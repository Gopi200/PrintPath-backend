import * as mysql2 from 'mysql2';
 
// Create the connection pool. The pool-specific settings are the defaults
export const pool = mysql2.createPool({
  host: 'local.gopi.day',
  user: 'dewin',
  password: 'aTPA72cJPU4KY@D6xdUHQ0W12pHHCVAQUDa$dXh!*Df6cPL3uo0Jq4%1S&5SaG%x7vKTNKVxX94MEp@9whoVBv!VnYG0I6KbgHJ8jGXfPZQEFMH*hJ8F8Qw&uLwD*%@I',
  database: 'PrintPath',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});