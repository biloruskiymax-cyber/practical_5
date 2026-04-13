const http = require('http');

const server = http.createServer((req, res) => {

    if (req.method === 'POST' && req.url === '/json-object') {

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

                // Валідація
                if (typeof body.name !== 'string') {
                    res.statusCode = 422;
                    res.end();
                    return;
                }

                if (typeof body.age !== 'number') {
                    res.statusCode = 422;
                    res.end();
                    return;
                }

                // Формування відповіді
                const response = {
                    greeting: "Hello " + body.name,
                    isAdult: body.age >= 18
                };

                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify(response));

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

// порт з verify або 3000
const PORT = process.argv[2] || 3000;

server.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});