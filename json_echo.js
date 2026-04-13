const http = require('http');

const server = http.createServer((req, res) => {
    // перевіряємо маршрут і метод
    if (req.method === 'POST' && req.url === '/json-echo') {

        let rawBody = '';

        // читаємо дані
        req.on('data', chunk => {
            rawBody += chunk;
        });

        // коли отримали все тіло
        req.on('end', () => {
            try {
                // якщо порожнє тіло
                if (!rawBody) {
                    res.statusCode = 400;
                    res.end('Invalid JSON');
                    return;
                }

                const parsed = JSON.parse(rawBody);

                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify(parsed));

            } catch (e) {
                res.statusCode = 400;
                res.end('Invalid JSON');
            }
        });

    } else {
        res.statusCode = 404;
        res.end('Not Found');
    }
});

// порт з аргументів або 3000
const PORT = process.argv[2] || 3000;

server.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});