import { createReadStream } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, resolve } from 'node:path';
import process from 'node:process';
import { URL } from 'node:url';

import { resolveStaticFile } from './static-files.mjs';

const outputDirectory = resolve('out');
const port = Number(process.env.PORT ?? 3101);

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

createServer((request, response) => {
  const { pathname } = new URL(request.url ?? '/', 'http://localhost');
  const filePath = resolveStaticFile(pathname, { outputDirectory });
  const responseFile = filePath ?? join(outputDirectory, '404.html');

  response.statusCode = filePath ? 200 : 404;
  response.setHeader(
    'Content-Type',
    contentTypes[extname(responseFile)] ?? 'application/octet-stream',
  );
  createReadStream(responseFile).pipe(response);
}).listen(port, '127.0.0.1');
