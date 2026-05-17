const http = require('http');

const server = http.createsServer((req => {
  req.end('Jenkins CI/CD Project Running!');
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});
