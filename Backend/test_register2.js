const http = require('http');

const data = JSON.stringify({
  firstName: 'Auto',
  lastName: 'Tester',
  email: `autotest_${Date.now()}@example.com`,
  phone: '9999999999',
  password: 'Password123'
});

const options = {
  hostname: '127.0.0.1',
  port: 5000,
  path: '/api/auth/register',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data),
  },
  timeout: 10000,
};

const req = http.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => (body += chunk));
  res.on('end', () => {
    console.log('status', res.statusCode);
    console.log('headers', res.headers);
    console.log('body', body);
  });
});

req.on('error', (e) => console.error('request error', e));
req.write(data);
req.end();
