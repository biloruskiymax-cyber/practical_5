const http = require('http');

const server = http.createServer((req, res) => {

    if (req.method === 'POST' && req.url === '/json-array') {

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

                // перевірка на існування поля
                if (!body.numbers || !Array.isArray(body.numbers)) {
                    res.statusCode = 422;
                    res.end();
                    return;
                }

                // перевірка елементів масиву
                for (const n of body.numbers) {
                    if (typeof n !== 'number') {
                        res.statusCode = 422;
                        res.end();
                        return;
                    }
                }

                const numbers = body.numbers;

                const count = numbers.length;

                const sum = numbers.reduce((acc, n) => acc + n, 0);

                const average = count === 0 ? 0 : sum / count;

                const result = {
                    count,
                    sum,
                    average
                };

                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify(result));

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