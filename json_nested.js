const http = require('http');

const server = http.createServer((req, res) => {

    if (req.method === 'POST' && req.url === '/json-nested') {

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

                // перевірка структури
                if (!body || typeof body !== 'object') {
                    res.statusCode = 422;
                    res.end();
                    return;
                }

                if (!body.user || typeof body.user !== 'object') {
                    res.statusCode = 422;
                    res.end();
                    return;
                }

                const user = body.user;

                if (typeof user.name !== 'string') {
                    res.statusCode = 422;
                    res.end();
                    return;
                }

                if (!Array.isArray(user.roles)) {
                    res.statusCode = 422;
                    res.end();
                    return;
                }

                // обчислення
                const name = user.name;
                const roleCount = user.roles.length;
                const isAdmin = user.roles.includes('admin');

                const result = {
                    name,
                    roleCount,
                    isAdmin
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