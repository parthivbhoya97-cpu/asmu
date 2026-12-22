import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {
  handleApologyRequest,
  handleHealthRequest,
  loadEnvIfPresent,
} from './apologyHandler.js';

loadEnvIfPresent();

const PORT = Number(process.env.PORT) || 3001;
const DIST_DIR = path.resolve(process.cwd(), 'dist');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

function serveStatic(req, res) {
  const reqPath = (req.url || '/').split('?')[0];
  const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
  let filePath = path.join(DIST_DIR, safePath === '/' ? 'index.html' : safePath);

  if (!filePath.startsWith(DIST_DIR)) {
    res.statusCode = 403;
    res.end('Forbidden');
    return;
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }

  if (!fs.existsSync(filePath)) {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Build not found. Run "npm run build" first.');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  res.statusCode = 200;
  res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer((req, res) => {
  const url = (req.url || '').split('?')[0];

  if (url === '/api/health' && req.method === 'GET') {
    return handleHealthRequest(req, res);
  }
  if (url === '/api/apology' && req.method === 'POST') {
    return handleApologyRequest(req, res);
  }

  if (url.startsWith('/api/')) {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: 'API route not found.' }));
    return;
  }

  return serveStatic(req, res);
});

server.listen(PORT, '127.0.0.1', () => {
  const hasKey = Boolean(process.env.OPENAI_API_KEY?.trim());
  console.log(
    `🧸 I'm Sorry, My Love server running at http://127.0.0.1:${PORT} (AI mode: ${
      hasKey ? 'OpenAI live' : 'Personalized fallback'
    })`
  );
});
