const { pool } = require('../config/db');

// 🔹 GET: Fetch user's daily progress
exports.getDailyProgress = async (req, res) => {
  const { userId } = req.params;
  const { date } = req.query;

  try {
    let query = 'SELECT * FROM daily_progress WHERE user_id = ?';
    const params = [userId];

    if (date) {
      query += ' AND date = ?';
      params.push(date);
    }

    query += ' ORDER BY date DESC';

    const [progress] = await pool.query(query, params);
    res.json(progress);
  } catch (error) {
    console.error('❌ Error fetching daily progress:', error);
    res.status(500).json({ error: error.message });
  }
};

// 🔹 POST: Log or update today's progress
exports.logProgress = async (req, res) => {
  const {
    user_id,
    weight,
    calories_consumed,
    calories_burned,
    water_intake_ml,
    notes
  } = req.body;

  try {
    // Check if an entry already exists for today
    const [existingEntry] = await pool.query(
      'SELECT id FROM daily_progress WHERE user_id = ? AND date = CURDATE()',
      [user_id]
    );

    if (existingEntry.length > 0) {
      // Update the existing entry
      await pool.query(
        `UPDATE daily_progress 
         SET 
            weight = COALESCE(?, weight),
            calories_consumed = COALESCE(?, calories_consumed),
            calories_burned = COALESCE(?, calories_burned),
            water_intake_ml = COALESCE(?, water_intake_ml),
            notes = COALESCE(?, notes),
            updated_at = CURRENT_TIMESTAMP
         WHERE id = ?`,
        [
          weight,
          calories_consumed,
          calories_burned,
          water_intake_ml,
          notes,
          existingEntry[0].id
        ]
      );
      res.json({ message: 'Progress updated successfully' });
    } else {
      // Insert new entry
      const [result] = await pool.query(
        `INSERT INTO daily_progress 
         (user_id, date, weight, calories_consumed, calories_burned, water_intake_ml, notes) 
         VALUES (?, CURDATE(), ?, ?, ?, ?, ?)`,
        [user_id, weight, calories_consumed, calories_burned, water_intake_ml, notes]
      );

      res.status(201).json({ id: result.insertId, message: 'Progress logged successfully' });
    }
  } catch (error) {
    console.error('❌ Error logging daily progress:', error);
    res.status(500).json({ error: error.message });
  }
};
