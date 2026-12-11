const http = require('http');

// Render (and similar hosts) require the app to listen on $PORT, otherwise
// the deploy is marked unhealthy. This tiny HTTP server also gives an
// uptime monitor something to ping so the free instance stays awake.
const port = Number(process.env.PORT || 3000);
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('AFK bot is running.');
});
server.listen(port, () => {
  console.log(`[keepalive] HTTP server listening on port ${port}`);
});

require('./bot.js');
