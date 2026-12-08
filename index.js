
const http = require('http');

const PORT = Number(process.env.PORT || 3000);

console.log('Node.js application starting...');
console.log('Node version:', process.version);
console.log('Listening port:', PORT);

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8'
    });

    res.end(JSON.stringify({
        status: 'OK',
        message: 'Enzonic Node.js is running',
        node: process.version,
        architecture: process.arch,
        port: PORT
    }, null, 2));
});

server.on('error', (err) => {
    console.error('Server error:', err);
    process.exit(1);
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server successfully started on port ${PORT}`);
});
