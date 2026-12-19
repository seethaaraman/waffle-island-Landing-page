import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import submitLeadHandler from './api/submit-lead.ts'

function localLeadApiPlugin(env: Record<string, string>): Plugin {
  const attachMiddleware = (middlewares: {
    use: (path: string, fn: (req: never, res: never, next: () => void) => void) => void;
  }) => {
    middlewares.use('/api/submit-lead', (req, res) => {
      if (env.LEAD_WEBHOOK_URL && !process.env.LEAD_WEBHOOK_URL) {
        process.env.LEAD_WEBHOOK_URL = env.LEAD_WEBHOOK_URL;
      }
      if (env.VITE_LEAD_WEBHOOK_URL && !process.env.VITE_LEAD_WEBHOOK_URL) {
        process.env.VITE_LEAD_WEBHOOK_URL = env.VITE_LEAD_WEBHOOK_URL;
      }
      if (env.LEAD_WEBHOOK_SECRET && !process.env.LEAD_WEBHOOK_SECRET) {
        process.env.LEAD_WEBHOOK_SECRET = env.LEAD_WEBHOOK_SECRET;
      }
      void submitLeadHandler(req, res);
    });
  };

  return {
    name: 'local-lead-api',
    configureServer(server) {
      attachMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), tailwindcss(), localLeadApiPlugin(env)],
  };
});
