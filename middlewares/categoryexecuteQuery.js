const mysql = require('mysql2/promise'); 

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  database: 'e_commerce_website'
});

async function executeQuery(query, params) {
  try {
    const [rows] = await pool.execute(query, params);
    return rows;
  } catch (error) {
    console.error('Database query failed: ', error);
    throw error;
  }
}

module.exports = { executeQuery };
