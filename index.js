const http = require('http');
const { Pool } = require('pg');

const pool = new Pool();

async function start() {
  await pool.query('SELECT 1');
  console.log('PostgreSQL connection successful');
  http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Hello world!\n');
  }).listen(3000, '0.0.0.0', () => console.log('Server listening on port 3000'));
}

start().catch((error) => {
  console.error('PostgreSQL connection failed:', error.message);
  process.exitCode = 1;
  pool.end();
});
