import * as mysql2 from 'mysql2';

// Create the connection pool. The pool-specific settings are the defaults
export const pool = mysql2.createPool({
  host: 'local.gopi.day',
  user: 'dewin',
  password: '6tT$1XazAK4HpH73WPxpyGaZqjn3EYr!d6vExRWaUjfhUc#x$svkd^p1!CYSH3C60%Dyo@w!4pzvZgiWCaF7iaCd!eWH6$F2ydgO2sJfP!3Gi4c40%5HarwcT!2^j85%',
  database: 'PrintPath',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});