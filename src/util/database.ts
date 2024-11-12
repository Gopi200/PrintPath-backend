import * as mysql2 from 'mysql2';

// Create the connection pool. The pool-specific settings are the defaults
export const pool = mysql2.createPool({
  host: 'db1.gamestarhosting.com',
  user: 'u473_fZE1H8aNhW',
  password: 'Y+Tt4MiJM@.Yt3CX8diu3D8Z',
  database: 's473_Printpath',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});