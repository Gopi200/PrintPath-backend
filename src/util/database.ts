import * as mysql2 from 'mysql2';

// Create the connection pool. The pool-specific settings are the defaults
export const pool = mysql2.createPool({
  host: '',
  user: '',
  password: '',
  database: 'PrintPath',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});