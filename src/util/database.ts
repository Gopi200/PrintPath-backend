import * as mysql2 from 'mysql2';
 
// Create the connection pool. The pool-specific settings are the defaults
export const pool = mysql2.createPool({
  host: 'local.gopi.day',
  user: 'melissa',
  password: '3@SzHMn1fWBNQN1!80wRE^Ks%#zkcL%7^HBjfhBFMs4HIoKXTPzyIe1r7DA^5H36w1zC81ATTzzP775K$g8ETO6X76R*U2ipZswJfI*FO%Q7^QrdPaKB!qZab$W2nKYn',
  database: 'PrintPath',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});