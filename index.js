// index.js
// where your node app starts

// init project
require('dotenv').config();
var express = require('express');
var app = express();

// trust proxy to get correct client IP behind Replit's proxy
app.set('trust proxy', true);

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC
var cors = require('cors');
app.use(cors({ optionsSuccessStatus: 200 })); // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static('public'));

// http://expressjs.com/en/starter/basic-routing.html
app.get('/', function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

// your first API endpoint...
app.get('/api/hello', function (req, res) {
  res.json({ greeting: 'hello API' });
});

// Request Header Parser endpoint
app.get('/api/whoami', function (req, res) {
  // Get IP address (handle proxy forwarding)
  var ipaddress = req.ip || req.connection.remoteAddress || '';
  
  // Get Accept-Language header
  var language = req.headers['accept-language'] || '';
  
  // Get User-Agent header
  var software = req.headers['user-agent'] || '';
  
  res.json({
    ipaddress: ipaddress,
    language: language,
    software: software
  });
});

// listen for requests :)
var port = process.env.PORT || 5000;
var host = process.env.HOST || '0.0.0.0';
var listener = app.listen(port, host, function () {
  console.log('Your app is listening on ' + host + ':' + listener.address().port);
});
