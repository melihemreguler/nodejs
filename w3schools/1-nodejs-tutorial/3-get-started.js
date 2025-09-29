
let http = require('http');

let contentType = { 'Content-Type': 'text/plain' };

let requestHandler = function (req, res) {
  res.writeHead(200, contentType);
  res.end('Hello World!');
};

let server = http.createServer(requestHandler);

server.listen(8080);