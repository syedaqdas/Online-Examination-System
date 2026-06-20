const mysql = require("mysql2/promise");

const connectionOptions = process.env.DATABASE_URL
  ? process.env.DATABASE_URL
  : {
      host: process.env.DB_HOST || "localhost",
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME || "online_examination",
      waitForConnections: true,
      connectionLimit: 10,
      enableKeepAlive: true
    };

const pool = mysql.createPool(connectionOptions);

async function verifyDatabaseConnection() {
  const connection = await pool.getConnection();
  await connection.ping();
  connection.release();
}

module.exports = { pool, verifyDatabaseConnection };
