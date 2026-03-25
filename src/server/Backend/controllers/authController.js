const { pool } = require('../config/db');
const bcrypt = require('bcrypt');

// ✅ User Registration
exports.registerUser = async (req, res) => {
  try {
    const {
      username, full_name, password,
      age, gender, weight, height, activity_level
    } = req.body;

    if (!username || !full_name || !password) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const checkUsernameSql = 'SELECT * FROM users WHERE username = ?';
    const [existingUsers] = await pool.query(checkUsernameSql, [username]);

    if (existingUsers.length > 0) {
      return res.status(409).json({ message: 'Username already taken' });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);
    const insertSql = `
      INSERT INTO users (username, full_name, password, age, gender, weight, height, activity_level)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [username, full_name, hashedPassword, age, gender, weight, height, activity_level];

    await pool.query(insertSql, values);
    res.status(201).json({ message: 'User registered successfully' });

  } catch (err) {
    console.error('❌ Registration error:', err);
    res.status(500).json({ message: 'Failed to register user' });
  }
};

// ✅ User Login
exports.loginUser = async (req, res) => {
  console.log('🟡 Login endpoint hit');
  console.log('Request body:', req.body);

  const { username, password } = req.body;

  if (!username || !password) {
    console.log('⛔ Missing username or password');
    return res.status(400).json({ message: 'Username and password required' });
  }

  try {
    const [results] = await pool.query('SELECT * FROM users WHERE username = ?', [username]);
    console.log('🔍 Query results:', results);

    if (results.length === 0) {
      console.log('❌ No user found');
      return res.status(401).json({ message: 'Invalid username or password' });
    }

    const user = results[0];
    console.log('🧍 User found:', user);

    const passwordMatch = bcrypt.compareSync(password, user.password);
    console.log('🔐 Password match:', passwordMatch);

    if (!passwordMatch) {
      console.log('❌ Password mismatch');
      return res.status(401).json({ message: 'Invalid username or password' });
    }

    const userInfo = {
      id: user.id,
      username: user.username,
      full_name: user.full_name
    };

    res.json({
      token: 'dummy-token',
      user: userInfo
    });
  } catch (err) {
    console.error('❌ Login DB error:', err);
    res.status(500).json({ message: 'Login failed' });
  }
};

