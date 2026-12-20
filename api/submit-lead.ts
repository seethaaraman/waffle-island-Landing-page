interface IncomingReq {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
  body?: unknown;
  on?: (event: string, listener: (chunk: Uint8Array | string) => void) => void;
}

interface OutgoingRes {
  statusCode: number;
  setHeader: (name: string, value: string) => void;
  end: (chunk?: string) => void;
}

const MAX_SUBMISSIONS_PER_IP = 2;
const WINDOW_MS = 24 * 60 * 60 * 1000;
const ipHits = new Map<string, number[]>();

function extractClientIp(req: IncomingReq): string {
  const edgeHeader =
    req.headers['x-vercel-forwarded-for'] ??
    req.headers['cf-connecting-ip'] ??
    req.headers['x-real-ip'];
  const rawEdge = Array.isArray(edgeHeader) ? edgeHeader[0] : edgeHeader;
  if (rawEdge) {
    const first = rawEdge.split(',')[0]?.trim();
    if (first) return normalizeIp(first);
  }

  const forwarded = req.headers['x-forwarded-for'];
  const rawForwarded = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  if (rawForwarded) {
    const firstHop = rawForwarded.split(',')[0]?.trim();
    if (firstHop) return normalizeIp(firstHop);
  }

  return normalizeIp(req.socket?.remoteAddress || 'unknown');
}

function normalizeIp(ip: string): string {
  if (ip.startsWith('::ffff:')) return ip.slice(7);
  if (ip === '::1') return '127.0.0.1';
  return ip;
}

function pruneAndCheckMemoryLimit(ip: string): { allowed: boolean; count: number } {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter((ts) => now - ts < WINDOW_MS);
  if (recent.length >= MAX_SUBMISSIONS_PER_IP) {
    ipHits.set(ip, recent);
    return { allowed: false, count: recent.length };
  }
  return { allowed: true, count: recent.length };
}

function recordMemoryHit(ip: string): void {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter((ts) => now - ts < WINDOW_MS);
  recent.push(now);
  ipHits.set(ip, recent);
}

async function readJsonBody(req: IncomingReq): Promise<Record<string, unknown> | null> {
  if (req.body && typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body) as Record<string, unknown>;
    } catch {
      return null;
    }
  }
  if (!req.on) return null;

  return new Promise((resolve) => {
    const decoder = new TextDecoder();
    const chunks: string[] = [];
    req.on!('data', (chunk) => {
      chunks.push(typeof chunk === 'string' ? chunk : decoder.decode(chunk, { stream: true }));
    });
    req.on!('end', () => {
      chunks.push(decoder.decode());
      try {
        resolve(JSON.parse(chunks.join('') || '{}') as Record<string, unknown>);
      } catch {
        resolve(null);
      }
    });
  });
}

function sendJson(res: OutgoingRes, status: number, payload: Record<string, unknown>): void {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

export default async function handler(req: IncomingReq, res: OutgoingRes): Promise<void> {
  if (req.method !== 'POST') {
    sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    return;
  }

  const body = await readJsonBody(req);
  if (!body) {
    sendJson(res, 400, { ok: false, error: 'Invalid request payload.' });
    return;
  }

  // Silently drop honeypot bots without consuming quota.
  if (typeof body.botField === 'string' && body.botField.trim().length > 0) {
    sendJson(res, 200, { ok: true, mode: 'webhook', skipped: true });
    return;
  }

  const clientIp = extractClientIp(req);
  const check = pruneAndCheckMemoryLimit(clientIp);
  if (!check.allowed) {
    sendJson(res, 429, {
      ok: false,
      rateLimited: true,
      error:
        'Limit reached: only 2 enquiries are allowed per IP address every 24 hours. Please call +91 96008 31634 or message us on WhatsApp.',
    });
    return;
  }

  const webhookUrl = (process.env.LEAD_WEBHOOK_URL || process.env.VITE_LEAD_WEBHOOK_URL || '').trim();
  const webhookSecret = (process.env.LEAD_WEBHOOK_SECRET || '').trim();

  if (!webhookUrl) {
    recordMemoryHit(clientIp);
    sendJson(res, 200, { ok: true, mode: 'unconfigured', remaining: MAX_SUBMISSIONS_PER_IP - (check.count + 1) });
    return;
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      redirect: 'follow',
      body: JSON.stringify({
        ...body,
        clientIp,
        webhookSecret,
      }),
    });

    const text = await upstream.text();
    let parsed: { ok?: boolean; rateLimited?: boolean; error?: string; remaining?: number } = {};
    try {
      parsed = JSON.parse(text) as typeof parsed;
    } catch {
      // Upstream returned non-JSON text; treat HTTP 2xx as accepted.
    }

    if (parsed.rateLimited || upstream.status === 429) {
      sendJson(res, 429, {
        ok: false,
        rateLimited: true,
        error:
          parsed.error ||
          'Limit reached: only 2 enquiries are allowed per IP address every 24 hours. Please call +91 96008 31634 or message us on WhatsApp.',
      });
      return;
    }

    if (!upstream.ok || parsed.ok === false) {
      sendJson(res, 502, {
        ok: false,
        error: parsed.error || 'Could not forward submission to Google Sheets.',
      });
      return;
    }

    recordMemoryHit(clientIp);
    sendJson(res, 200, {
      ok: true,
      mode: 'webhook',
      remaining: parsed.remaining ?? MAX_SUBMISSIONS_PER_IP - (check.count + 1),
    });
  } catch {
    sendJson(res, 502, {
      ok: false,
      error: 'Network error contacting Google Sheets webhook.',
    });
  }
}
