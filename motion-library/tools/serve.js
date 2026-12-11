#!/usr/bin/env node
// Static server with HTTP range requests. Chrome will not seek an mp4,
// including the speed-ramp preview and the composited export, unless the
// file can be fetched with Range.
const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const port = Number(process.env.PORT || 8765);
const types = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.mp4': 'video/mp4',
    '.webm': 'video/webm',
    '.woff2': 'font/woff2',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.txt': 'text/plain; charset=utf-8'
};

const server = http.createServer(function (req, res) {
    const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
    const file = path.normalize(path.join(root, urlPath === '/' ? 'index.html' : urlPath));
    if (file !== root && !file.startsWith(root + path.sep)) {
        res.writeHead(403);
        res.end();
        return;
    }
    fs.stat(file, function (err, stat) {
        if (err || !stat.isFile()) {
            res.writeHead(404);
            res.end('not found');
            return;
        }
        const type = types[path.extname(file)] || 'application/octet-stream';
        const range = req.headers.range;
        if (range) {
            const match = /bytes=(\d*)-(\d*)/.exec(range);
            if (!match) {
                res.writeHead(416);
                res.end();
                return;
            }
            const start = match[1] ? parseInt(match[1], 10) : 0;
            const end = match[2] ? parseInt(match[2], 10) : stat.size - 1;
            if (start > end || end >= stat.size) {
                res.writeHead(416, { 'Content-Range': 'bytes */' + stat.size });
                res.end();
                return;
            }
            res.writeHead(206, {
                'Content-Type': type,
                'Accept-Ranges': 'bytes',
                'Content-Range': 'bytes ' + start + '-' + end + '/' + stat.size,
                'Content-Length': end - start + 1
            });
            fs.createReadStream(file, { start: start, end: end }).pipe(res);
            return;
        }
        res.writeHead(200, {
            'Content-Type': type,
            'Accept-Ranges': 'bytes',
            'Content-Length': stat.size
        });
        fs.createReadStream(file).pipe(res);
    });
});

server.listen(port, function () {
    console.log('cutcipe http://127.0.0.1:' + port);
});
