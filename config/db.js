const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

const connectWithRetry = async () => {
  try {
    await pool.query("SELECT 1"); 
    console.log("✅ Database connected");
  } catch (err) {
    console.log("❌ DB not ready, retrying in 2s...");
    setTimeout(connectWithRetry, 2000);
  }
};

connectWithRetry();

module.exports = {
  query: (text, params) => pool.query(text, params),
};