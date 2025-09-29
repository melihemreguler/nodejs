const os = require('os');
console.log("os.platform():", os.platform());
console.log("os.arch():", os.arch());
console.log("os.cpus():", os.cpus());
console.log("os.freemem():", os.freemem());
console.log("os.totalmem():", os.totalmem());
console.log("os.homedir():", os.homedir());
console.log("os.uptime():", os.uptime());
console.log("os.hostname():", os.hostname());
console.log("os.networkInterfaces():", os.networkInterfaces());

const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Hello World!'));
app.listen(8080);