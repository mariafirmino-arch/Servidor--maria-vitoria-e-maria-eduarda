const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');

const hostname = '127.0.0.1';
const port = 3000;

// Lista de rotas válidas
const rotas = [
  '/', 
  '/pagina-1', 
  '/pagina-2', 
  '/pagina-3', 
  '/pagina-4', 
  '/pagina-5', 
  '/pagina-6'
];

const server = http.createServer((req, res) => {
    const rota = url.parse(req.url).pathname;

    res.setHeader('Content-Type', 'text/html; charset=utf-8');

    let arquivo = '';

    if (rota === '/') arquivo = 'index.html';
    else if (rota === '/pagina-1') arquivo = 'pagina-1.html';
    else if (rota === '/pagina-2') arquivo = 'pagina-2.html';
    else if (rota === '/pagina-3') arquivo = 'pagina-3.html';
    else if (rota === '/pagina-4') arquivo = 'pagina-4.html';
    else if (rota === '/pagina-5') arquivo = 'pagina-5.html';
    else if (rota === '/pagina-6') arquivo = 'pagina-6.html';
    else arquivo = '404.html';  // se rota não existe, usa 404

    const caminho = path.join(__dirname, 'public', arquivo);

    fs.readFile(caminho, (err, data) => {
        if (err) {
            // Se mesmo assim não encontrar o arquivo, mostra 404 padrão
            res.statusCode = 404;
            res.end('<h1>404 - Página não encontrada</h1>');
        } else {
            res.statusCode = arquivo === '404.html' ? 404 : 200;
            res.end(data);
        }
    });
});

server.listen(port, hostname, () => {
    console.log(`Servidor rodando em http://${hostname}:${port}/`);
});