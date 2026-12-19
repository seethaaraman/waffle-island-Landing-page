export interface EventsLeadPayload {
  formType: 'events';
  name: string;
  phone: string;
  eventDate: string;
  location: string;
  eventType: string;
  comments: string;
  botField?: string;
}

export interface FranchiseLeadPayload {
  formType: 'franchise';
  operatorRole: string;
  involvement: string;
  socialUrl: string;
  education: string;
  hospitalityExp: string;
  priorFranchise: string;
  businessCareer: string;
  annualIncome: string;
  fullName: string;
  email: string;
  phone: string;
  currentCity: string;
  targetCity: string;
  storeFormat: string;
  propertyStatus: string;
  spaceArea: string;
  timeline: string;
  notes: string;
  botField?: string;
}

export type LeadPayload = EventsLeadPayload | FranchiseLeadPayload;

export const WAFFLE_WHATSAPP_NUMBER = '919600831634';

/**
 * Formats a pre-filled WhatsApp click-to-chat URL containing the enquiry details.
 */
export function buildWhatsAppUrl(payload: LeadPayload): string {
  const lines =
    payload.formType === 'events'
      ? [
          'Hi Waffle Island Team! I submitted an Event & Catering enquiry:',
          `• Name: ${payload.name}`,
          `• Phone: ${payload.phone}`,
          `• Event Type: ${payload.eventType}`,
          `• Event Date: ${payload.eventDate}`,
          `• Location: ${payload.location}`,
          payload.comments ? `• Guest Count / Notes: ${payload.comments}` : '',
        ]
      : [
          'Hi Waffle Island Team! I submitted a Franchise enquiry:',
          `• Name: ${payload.fullName}`,
          `• Email: ${payload.email}`,
          `• Phone: ${payload.phone}`,
          `• Current City: ${payload.currentCity}`,
          `• Target City / Locality: ${payload.targetCity}`,
          `• Store Format: ${payload.storeFormat}`,
          `• Property Status: ${payload.propertyStatus}${payload.spaceArea ? ` (${payload.spaceArea})` : ''}`,
          `• Launch Timeline: ${payload.timeline}`,
          `• Operator Role: ${payload.operatorRole}`,
          payload.notes ? `• Notes: ${payload.notes}` : '',
        ];

  const message = lines.filter(Boolean).join('\n');
  return `https://wa.me/${WAFFLE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const MAX_SUBMISSIONS_PER_24H = 2;
const WINDOW_MS = 24 * 60 * 60 * 1000;
const STORAGE_KEY = 'waffle_island_lead_submissions_v1';
const RATE_LIMIT_MSG =
  'Limit reached: only 2 enquiries are allowed per IP/device every 24 hours. Please call +91 96008 31634 or message us on WhatsApp.';

function getRecentClientSubmissions(): number[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const now = Date.now();
    return parsed.filter((ts): ts is number => typeof ts === 'number' && now - ts < WINDOW_MS);
  } catch {
    return [];
  }
}

function recordClientSubmission(): void {
  if (typeof window === 'undefined') return;
  try {
    const recent = getRecentClientSubmissions();
    recent.push(Date.now());
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(recent));
  } catch {
    // Ignore storage quota errors in private browsing modes.
  }
}

export interface LeadSubmissionResult {
  ok: boolean;
  mode: 'webhook' | 'unconfigured';
  rateLimited?: boolean;
  error?: string;
}

/**
 * Posts Events or Franchise form submissions through /api/submit-lead (server IP rate-limited to 2 per 24h).
 * Falls back to VITE_LEAD_WEBHOOK_URL only when no serverless API route exists.
 */
export async function submitLead(payload: LeadPayload): Promise<LeadSubmissionResult> {
  if (payload.botField?.trim()) {
    return { ok: true, mode: 'unconfigured' };
  }

  if (getRecentClientSubmissions().length >= MAX_SUBMISSIONS_PER_24H) {
    return {
      ok: false,
      mode: 'webhook',
      rateLimited: true,
      error: RATE_LIMIT_MSG,
    };
  }

  const enrichedPayload = {
    ...payload,
    submittedAt: new Date().toISOString(),
    sourceUrl: typeof window !== 'undefined' ? window.location.href : '',
  };

  try {
    const apiRes = await fetch('/api/submit-lead', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(enrichedPayload),
    });

    if (apiRes.status === 429) {
      const data = (await apiRes.json().catch(() => ({}))) as { error?: string };
      return {
        ok: false,
        mode: 'webhook',
        rateLimited: true,
        error: data.error || RATE_LIMIT_MSG,
      };
    }

    if (apiRes.ok) {
      const data = (await apiRes.json().catch(() => ({}))) as {
        ok?: boolean;
        mode?: 'webhook' | 'unconfigured';
        error?: string;
      };
      if (data.ok === false) {
        return {
          ok: false,
          mode: 'webhook',
          error: data.error || 'Could not save your enquiry right now.',
        };
      }
      recordClientSubmission();
      return { ok: true, mode: data.mode === 'unconfigured' ? 'unconfigured' : 'webhook' };
    }

    if (apiRes.status !== 404 && apiRes.status !== 405) {
      const data = (await apiRes.json().catch(() => ({}))) as { error?: string };
      return {
        ok: false,
        mode: 'webhook',
        error:
          data.error ||
          'Could not send your submission right now. Please try again or call +91 96008 31634.',
      };
    }
  } catch {
    // Only fall through if /api/submit-lead is unavailable in a purely static environment.
  }

  const directWebhookUrl = import.meta.env.VITE_LEAD_WEBHOOK_URL?.trim();
  if (!directWebhookUrl) {
    recordClientSubmission();
    return { ok: true, mode: 'unconfigured' };
  }

  try {
    await fetch(directWebhookUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(enrichedPayload),
    });

    recordClientSubmission();
    return { ok: true, mode: 'webhook' };
  } catch {
    return {
      ok: false,
      mode: 'webhook',
      error:
        'Could not send your submission right now. Please check your internet connection or call +91 96008 31634.',
    };
  }
}
