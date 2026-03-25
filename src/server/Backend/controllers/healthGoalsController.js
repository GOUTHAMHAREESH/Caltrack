const { pool } = require('../config/db');

// Get user's health goals
exports.getUserGoals = async (req, res) => {
  const { userId } = req.params;
  try {
    const [goals] = await pool.query(
      'SELECT * FROM health_goals WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );
    res.json(goals);
  } catch (error) {
    console.error('Error fetching health goals:', error);
    res.status(500).json({ error: error.message });
  }
};

// Create new health goal
exports.createGoal = async (req, res) => {
  const { user_id, goal_type, target_value, target_date } = req.body;
  try {
    const [userResult] = await pool.query('SELECT * FROM users WHERE id = ?', [user_id]);
    if (!userResult.length) {
      return res.status(404).json({ error: 'User not found' });
    }

    const [result] = await pool.query(
      'INSERT INTO health_goals (user_id, goal_type, target_value, start_date, target_date) VALUES (?, ?, ?, CURDATE(), ?)',
      [user_id, goal_type, target_value, target_date]
    );
    res.status(201).json({ id: result.insertId, message: 'Goal created successfully' });
  } catch (error) {
    console.error('Error creating health goal:', error);
    res.status(500).json({ error: error.message });
  }
};

// Update goal progress
exports.updateGoalProgress = async (req, res) => {
  const { goalId } = req.params;
  const { current_value, status } = req.body;
  try {
    await pool.query(
      'UPDATE health_goals SET current_value = ?, status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [current_value, status, goalId]
    );
    res.json({ message: 'Goal progress updated successfully' });
  } catch (error) {
    console.error('Error updating goal progress:', error);
    res.status(500).json({ error: error.message });
  }
};

// Delete a goal
exports.deleteGoal = async (req, res) => {
  const { goalId } = req.params;
  try {
    await pool.query('DELETE FROM health_goals WHERE id = ?', [goalId]);
    res.json({ message: 'Goal deleted successfully' });
  } catch (error) {
    console.error('Error deleting goal:', error);
    res.status(500).json({ error: error.message });
  }
};