const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const foodRoutes = require('./routes/foodRoutes');
const exerciseRoutes = require('./routes/exerciseRoutes');
const healthGoalsRoutes = require('./routes/healthGoalsRoutes');
const dailyProgressRoutes = require('./routes/dailyProgressRoutes');
const adminNotesRoutes = require('./routes/adminNotesRoutes');
const authController = require('./controllers/authController');
const { pool, validateConnection } = require('./config/db'); // Ensure DB is connected

dotenv.config();
const app = express();
const PORT = process.env.PORT || 8082;

// Middleware
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// ✅ Route handlers
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/food', foodRoutes);      // 👈 Already using /api/food, keep as is
app.use('/api/exercise', exerciseRoutes);
app.use('/api/health-goals', healthGoalsRoutes);
app.use('/api/daily-progress', dailyProgressRoutes);
app.use('/api/admin-notes', adminNotesRoutes);

// ✅ Optional: direct login endpoint for legacy frontend

// Request logging middleware

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error occurred:', {
    timestamp: new Date().toISOString(),
    method: req.method,
    url: req.url,
    error: err.message,
    stack: err.stack,
    code: err.code,
    errno: err.errno,
    sqlState: err.sqlState,
    sqlMessage: err.sqlMessage
  });

  // Determine if it's a database error
  const isDatabaseError = err.sqlMessage || err.sqlState;

  res.status(err.status || 500).json({
    status: 'error',
    message: isDatabaseError ? err.sqlMessage : err.message || 'Internal server error',
    code: err.code,
    sqlState: err.sqlState,
    timestamp: new Date().toISOString()
  });
});

// Root route for test
app.get('/', (req, res) => {
  res.send('CalTrack backend running!');
});
// ✅ Test MySQL connection route
app.get('/api/test-db', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT 1 + 1 AS result');
    res.json(rows);
  } catch (err) {
    console.error('❌ MySQL test error:', err);
    res.status(500).json({ error: 'Database connection failed' });
  }
});
app.get('/api/exercise/health', (req, res) => {
  console.log('🛠️ Health check hit');
  res.send('OK');
});


app.listen(PORT, '0.0.0.0', (err) => {
  if (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
