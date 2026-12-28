import { createServer } from 'node:http';

const server = createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'GET' && req.url === '/health') {
    res.statusCode = 200;
    res.end(JSON.stringify({ status: 'ok' }));
    return;
  }

  res.statusCode = 404;
  res.end(JSON.stringify({ erro: 'rota não encontrada' }));
});

server.listen(3000, () => {
  console.log('API rodando em http://localhost:3000');
});
