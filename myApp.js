var express = require('express');
var app = express();

// Challenge 1: Require Helmet
const helmet = require('helmet');
// Challenge 2: Hide "X-Powered-By" header
//app.use(helmet.hidePoweredBy());

// Challenge 3: Set Helmet frameguard (prevent clickjacking)
//app.use(helmet.frameguard({ action: 'sameorigin' }));

// Challenge 4: Set Helmet XSS filter
//app.use(helmet.xssFilter());



























module.exports = app;
const api = require('./server.js');
app.use(express.static('public'));
app.disable('strict-transport-security');
app.use('/_api', api);
/* temp block 
const helmetVersion = require('helmet/package.json').version;
app.use((req, res, next) => {
    res.setHeader('X-Helmet-Version', helmetVersion);
    next();
});
 END OF BLOCK */

app.get("/", function (request, response) {
  response.sendFile(__dirname + '/views/index.html');
});
let port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Your app is listening on port ${port}`);
});
