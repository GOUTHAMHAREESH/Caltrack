const { pool } = require('../config/db');

// Get all food logs by user
exports.getFoodLogs = async (req, res) => {
  const { userId } = req.params;
  console.log(`📥 Fetching food logs for userId: ${userId}`);

  try {
    const [results] = await pool.query('SELECT * FROM food_logs WHERE user_id = ?', [userId]);
    res.json(results);
  } catch (err) {
    console.error('❌ Error fetching food logs:', err);
    res.status(500).json({ error: err.message });
  }
};

// Add or update food log
exports.saveFoodLog = async (req, res) => {
  const { id, name, calories, quantity, totalCalories, userId } = req.body;

  try {
    if (id) {
      console.log("✏️ Updating food entry with ID:", id);
      await pool.query(
        'UPDATE food_logs SET name=?, calories=?, quantity=?, totalCalories=? WHERE id=? AND user_id=?',
        [name, calories, quantity, totalCalories, id, userId]
      );
      res.json({ message: '✅ Updated successfully' });
    } else {
      console.log("➕ Inserting new food entry");
      console.log("🟡 Received food log:", req.body);

      const [result] = await pool.query(
        'INSERT INTO food_logs (food_name, calories, quantity, totalCalories, user_id) VALUES (?, ?, ?, ?, ?)',
        [name, calories, quantity, totalCalories, userId]
      );

      console.log('✅ Inserted new entry with ID:', result.insertId);
      res.json({ id: result.insertId, name, calories, quantity, totalCalories, userId });
    }
  } catch (err) {
    console.error('❌ Save error:', err);
    res.status(500).json({ error: err.message });
  }
};

// Delete a food log
exports.deleteFoodLog = async (req, res) => {
  const { id } = req.params;
  console.log(`🗑️ Deleting food log ID: ${id}`);

  try {
    await pool.query('DELETE FROM food_logs WHERE id = ?', [id]);
    console.log('✅ Deleted food log successfully');
    res.json({ message: '🗑️ Deleted successfully' });
  } catch (err) {
    console.error('❌ Delete error:', err);
    res.status(500).json({ error: err.message });
  }
};
