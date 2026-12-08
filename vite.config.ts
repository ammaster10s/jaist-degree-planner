import fs from 'node:fs';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const DATA_FILE = path.resolve(process.cwd(), 'data/boards.json');

function attachBoardsApi(
  middlewares: {
    use: (
      route: string,
      handler: (req: IncomingMessage, res: ServerResponse) => void
    ) => void;
  }
) {
  middlewares.use('/api/boards', (req, res) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');

    if (req.method === 'GET') {
      try {
        if (!fs.existsSync(DATA_FILE)) {
          res.statusCode = 200;
          res.end(JSON.stringify({ exists: false }));
          return;
        }
        const raw = fs.readFileSync(DATA_FILE, 'utf8');
        const parsed = JSON.parse(raw);
        res.statusCode = 200;
        res.end(JSON.stringify({ exists: true, ...parsed }));
      } catch (err) {
        res.statusCode = 500;
        res.end(JSON.stringify({ error: String(err) }));
      }
      return;
    }

    if (req.method === 'POST') {
      const chunks: Buffer[] = [];
      req.on('data', (chunk: Buffer) => chunks.push(chunk));
      req.on('end', () => {
        try {
          const body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
          if (!body || !Array.isArray(body.boards) || body.boards.length === 0) {
            res.statusCode = 400;
            res.end(JSON.stringify({ error: 'Invalid boards payload' }));
            return;
          }
          fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
          const payload = {
            boards: body.boards,
            activeId: body.activeId ?? body.boards[0].id,
            savedAt: new Date().toISOString(),
          };
          fs.writeFileSync(DATA_FILE, JSON.stringify(payload, null, 2), 'utf8');
          res.statusCode = 200;
          res.end(JSON.stringify({ ok: true, savedAt: payload.savedAt }));
        } catch (err) {
          res.statusCode = 400;
          res.end(JSON.stringify({ error: String(err) }));
        }
      });
      return;
    }

    res.statusCode = 405;
    res.end(JSON.stringify({ error: 'Method not allowed' }));
  });
}

function localBoardsPersistencePlugin(): Plugin {
  return {
    name: 'jaist-local-boards-persistence',
    configureServer(server) {
      attachBoardsApi(server.middlewares);
    },
    configurePreviewServer(server) {
      attachBoardsApi(server.middlewares);
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), localBoardsPersistencePlugin()],
  server: {
    port: 5175,
    strictPort: true,
  },
  preview: {
    port: 5175,
    strictPort: true,
  },
});
