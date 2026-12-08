const http = require('http');
const net = require('net');
const os = require('os');

const PORT = process.env.PORT || 3000;

async function testTCP() {
    return new Promise(resolve => {
        const socket = net.createConnection({
            host: 'region1.v2.argotunnel.com',
            port: 7844
        });

        socket.setTimeout(5000);

        socket.once('connect', () => {
            socket.destroy();
            resolve('PASS');
        });

        socket.once('timeout', () => {
            socket.destroy();
            resolve('TIMEOUT');
        });

        socket.once('error', error => {
            socket.destroy();
            resolve(error.code || 'FAILED');
        });
    });
}

const server = http.createServer(async (req, res) => {
    const result = {
        status: 'running',
        node: process.version,
        platform: os.platform(),
        architecture: os.arch(),
        cloudflare_tcp_7844: await testTCP()
    };

    res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8'
    });

    res.end(JSON.stringify(result, null, 2));
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Test server listening on port ${PORT}`);
});
