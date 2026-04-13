// Importa o módulo HTTP do Node.js
const http = require('http');

// Configuração do servidor
const host = 'http://localhost';
const port = 3000;
const stats = require('./pcRamUsage');

// Cria o servidor e define a resposta enviada ao cliente (navegador)
const server = http.createServer((req, res) => {
    let url = req.url;

    if (url === "/stats") {
        res.end(JSON.stringify(stats, null, 2));
    } else {
        res.end("<h1>Welcome!</h1>");
    }
})

// Inicia o servidor
server.listen(port, () => {
    console.log(`Server running on ${host}:${port}`);
});