const http = require('http');

const server = http.createServer((req, res) => {

    if (req.method === 'POST' && req.url === '/json-calc') {

        let rawBody = '';

        req.on('data', chunk => {
            rawBody += chunk;
        });

        req.on('end', () => {
            try {
                if (!rawBody) {
                    res.statusCode = 422;
                    res.end();
                    return;
                }

                const body = JSON.parse(rawBody);

                const { a, b, operation } = body;

                // перевірка обов’язкових полів
                if (typeof a !== 'number' || typeof b !== 'number' || typeof operation !== 'string') {
                    res.statusCode = 422;
                    res.end();
                    return;
                }

                let result;

                switch (operation) {
                    case 'add':
                        result = a + b;
                        break;

                    case 'subtract':
                        result = a - b;
                        break;

                    case 'multiply':
                        result = a * b;
                        break;

                    case 'divide':
                        if (b === 0) {
                            res.statusCode = 400;
                            res.end();
                            return;
                        }
                        result = a / b;
                        break;

                    default:
                        res.statusCode = 400;
                        res.end();
                        return;
                }

                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ result }));

            } catch (e) {
                res.statusCode = 422;
                res.end();
            }
        });

    } else {
        res.statusCode = 404;
        res.end('Not Found');
    }
});

// порт для verify
const PORT = process.argv[2] || 3000;

server.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});