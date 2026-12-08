const express = require('express');

const app = express();
const port = Number(process.env.PORT || 3000);

console.log('Starting Express server...');
console.log('Node.js:', process.version);
console.log('PORT:', port);

app.get('/', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Express server is running',
        node: process.version,
        arch: process.arch,
        port: port
    });
});

app.get('/health', (req, res) => {
    res.status(200).send('OK');
});

app.listen(port, '0.0.0.0', () => {
    console.log(`Express listening on 0.0.0.0:${port}`);
});
