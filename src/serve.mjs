// Zero-dependency static server for the Dont Cry demo.
import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, extname } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
const ROUTES = {
  '/': 'public/index.html',
  '/applications.json': 'data/applications.json',
  '/beta.json': 'data/beta.json',
  '/verification.json': 'output/verification.json',
};

createServer((req, res) => {
  const file = ROUTES[req.url.split('?')[0]];
  const path = file && resolve(ROOT, file);
  if (!path || !existsSync(path)) { res.writeHead(404); return res.end('not found'); }
  res.writeHead(200, { 'Content-Type': TYPES[extname(path)] || 'text/plain' });
  res.end(readFileSync(path));
}).listen(4174, () => console.log('Dont Cry demo at http://localhost:4174'));
