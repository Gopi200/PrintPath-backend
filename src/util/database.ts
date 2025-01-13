import * as mysql2 from "mysql2";

// Create the connection pool. The pool-specific settings are the defaults
export const pool = mysql2.createPool({
  host: "db1.gamestarhosting.com",
  user: "u560_hQ7ixQqCKH",
  password: "JtL0s9liBvrt^Pt0im.4hf.i",
  database: "s560_Printpath",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  multipleStatements: true
});