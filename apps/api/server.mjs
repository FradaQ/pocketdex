import { createServer } from 'node:http';

const port = Number(process.env.PORT ?? '8787');

createServer((request, response) => {
  const healthy = (request.method === 'GET' || request.method === 'HEAD') && request.url === '/health';
  response.writeHead(healthy ? 200 : 404, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  response.end(JSON.stringify(healthy ? { status: 'ok' } : { error: 'not_found' }));
}).listen(port, '127.0.0.1', () => {
  console.log(`PocketDex API health check: http://127.0.0.1:${port}/health`);
});
