var express = require("express");
var app = express();

const helmet = require("helmet");
app.use(helmet()); // For later challenges; for Challenge 1, just require helmet

const PORT = process.env.PORT || 3000; // <- dynamic port
app.listen(PORT, () => {
  console.log("App is listening on port " + PORT);
});
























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
