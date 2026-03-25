const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'caltrack',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
};

console.log('Database configuration:', {
  host: dbConfig.host,
  user: dbConfig.user,
  database: dbConfig.database,
  connectionLimit: dbConfig.connectionLimit
});

const pool = mysql.createPool(dbConfig);

// Add error handler for the pool
pool.on('error', (err) => {
  console.error('Unexpected pool error:', err);
  if (err.code === 'PROTOCOL_CONNECTION_LOST') {
    console.error('Database connection was closed.');
  }
  if (err.code === 'ER_CON_COUNT_ERROR') {
    console.error('Database has too many connections.');
  }
  if (err.code === 'ECONNREFUSED') {
    console.error('Database connection was refused.');
  }
});

// Test database connection and log detailed errors
async function validateConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Connected to MySQL database using promise wrapper');
    
    // Test query to verify connection is working
    const [result] = await connection.query('SELECT 1 as test');
    console.log('Connection test query result:', result);
    
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ DB connection error:', error);
    console.error('Error details:', {
      code: error.code,
      errno: error.errno,
      sqlState: error.sqlState,
      sqlMessage: error.sqlMessage,
      fatal: error.fatal
    });
    return false;
  }
}

// Initial connection validation
validateConnection().catch(error => {
  console.error('❌ Critical error during connection validation:', error);
  console.error('Stack trace:', error.stack);
});

// Export the pool and validation function
module.exports = {
  pool,
  validateConnection
};
