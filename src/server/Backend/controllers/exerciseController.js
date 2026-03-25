// controllers/exerciseController.js
const { pool } = require('../config/db');

// ✅ ADD EXERCISE
exports.addExercise = (req, res) => {
  const { user_id, activity_name, duration, calories_burned } = req.body;

  console.log("📥 Incoming exercise data:", req.body);

  if (!user_id || !activity_name || !duration || !calories_burned) {
    console.error("❌ Missing required fields", {
      user_id,
      activity_name,
      duration,
      calories_burned,
    });
    return res.status(400).json({ message: "Missing required fields" });
  }

  const sql = `
    INSERT INTO exercise_entries (user_id, activity_name, duration, calories_burned)
    VALUES (?, ?, ?, ?)
  `;

  const values = [user_id, activity_name, duration, calories_burned];

  pool.query(sql, values, (err, result) => {
    if (err) {
      console.error("❌ MySQL Error:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }
    console.log("✅ Exercise added successfully:", result.insertId);
    res.status(201).json({ message: "Exercise added", id: result.insertId });
  });
};

// ✅ GET EXERCISE HISTORY
exports.getExerciseHistory = async (req, res) => {
  const userId = req.params.userId;

  if (!userId) {
    return res.status(400).json({ message: "Missing user ID" });
  }

  const sql = `
    SELECT id, activity_name, duration, calories_burned
    FROM exercise_entries
    WHERE user_id = ?
    ORDER BY id DESC
  `;

  try {
    const [results] = await pool.query(sql, [userId]);

const formattedResults = results.map((row) => ({
  id: row.id,
  activityName: row.activity_name,
  duration: row.duration,
  caloriesBurned: row.calories_burned,
}));

res.json(formattedResults);

  } catch (err) {
    console.error("❌ Failed to fetch exercises:", err);
    res.status(500).json({ message: "Database error" });
  }
};
exports.deleteExercise = (req, res) => {
  console.log("🛠️ DELETE route called with ID:", req.params.id)
  const id = req.params.id;

  if (!id) {
    return res.status(400).json({ message: "Missing exercise ID" });
  }

  const sql = `DELETE FROM exercise_entries WHERE id = ?`;

  pool.query(sql, [id], (err, result) => {
    if (err) {
      console.error("❌ Failed to delete exercise:", err);
      return res.status(500).json({ message: "Database error" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Exercise not found" });
    }

    console.log(`🗑️ Exercise with ID ${id} deleted`);
    res.json({ message: "Exercise deleted" });
  });
};
