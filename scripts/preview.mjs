import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { createServer as createHttpServer } from 'node:http';
import { createServer as createHttpsServer } from 'node:https';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../apps/web/dist', import.meta.url));
const port = Number(process.env.PREVIEW_PORT ?? 4173);
const host = process.env.PREVIEW_HOST ?? '127.0.0.1';
const key = process.env.PREVIEW_TLS_KEY;
const cert = process.env.PREVIEW_TLS_CERT;
const types = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.svg', 'image/svg+xml'],
  ['.woff2', 'font/woff2'],
  ['.ttf', 'font/ttf'],
]);

await stat(resolve(root, 'index.html'));
if (Boolean(key) !== Boolean(cert)) throw new Error('Provide both PREVIEW_TLS_KEY and PREVIEW_TLS_CERT.');

async function serve(request, response) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  try {
    const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const file = resolve(root, path === '/' ? 'index.html' : '.' + path);
    if (!file.startsWith(root + sep)) throw new Error('Invalid path');
    const metadata = await stat(file);
    if (!metadata.isFile()) throw new Error('Not a file');
    response.writeHead(200, {
      'Content-Type': types.get(extname(file)) ?? 'application/octet-stream',
      'Content-Length': metadata.size,
      'X-Content-Type-Options': 'nosniff',
    });
    if (request.method === 'HEAD') response.end();
    else createReadStream(file).on('error', error => response.destroy(error)).pipe(response);
  } catch {
    response.writeHead(404).end('Not found');
  }
}

const server = key && cert
  ? createHttpsServer({ key: await readFile(key), cert: await readFile(cert) }, serve)
  : createHttpServer(serve);
server.listen(port, host, () => {
  console.log(`PocketDex preview: ${key ? 'https' : 'http'}://${host}:${port}`);
});
