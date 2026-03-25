const { pool } = require('../config/db');

// 📊 GET SYSTEM STATS
exports.getSystemStats = async (req, res) => {
  try {
    const [userRows] = await pool.query('SELECT COUNT(*) as count FROM users');
    const totalUsers = userRows[0].count;

    const [foodRows] = await pool.query('SELECT COUNT(*) as count, SUM(calories) as totalCalories FROM food_logs');
    const totalFoodEntries = foodRows[0].count;
    const totalCaloriesConsumed = foodRows[0].totalCalories || 0;

    const [exerciseRows] = await pool.query('SELECT COUNT(*) as count, SUM(calories_burned) as totalBurned FROM exercise_entries');
    const totalExerciseEntries = exerciseRows[0].count;
    const totalCaloriesBurned = exerciseRows[0].totalBurned || 0;

    const [activeRows] = await pool.query(`
      SELECT COUNT(DISTINCT user_id) as count 
      FROM (
        SELECT user_id FROM food_logs WHERE DATE(created_at) = CURDATE()
        UNION 
        SELECT user_id FROM exercise_entries WHERE DATE(timestamp) = CURDATE()
      ) as active_users
    `);
    const activeUsersToday = activeRows[0].count;

    const avgCaloriesPerUser = totalUsers > 0 ? Math.round(totalCaloriesConsumed / totalUsers) : 0;

    const [popularFoods] = await pool.query(`
      SELECT food_name, COUNT(*) as count 
      FROM food_logs 
      GROUP BY food_name 
      ORDER BY count DESC 
      LIMIT 5
    `);

    const [popularExercises] = await pool.query(`
      SELECT activity_name, COUNT(*) as count 
      FROM exercise_entries 
      GROUP BY activity_name 
      ORDER BY count DESC 
      LIMIT 5
    `);

    const [dailyActivity] = await pool.query(`
      SELECT 
        DATE(day_col) as date,
        COUNT(DISTINCT user_id) as users,
        COUNT(*) as entries
      FROM (
        SELECT user_id, created_at as day_col FROM food_logs
        UNION ALL
        SELECT user_id, timestamp as day_col FROM exercise_entries
      ) as combined_logs
      WHERE day_col >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
      GROUP BY DATE(day_col)
      ORDER BY date ASC
    `);

    const [calorieDistribution] = await pool.query(`
      SELECT 
        CASE 
          WHEN daily_calories < 1000 THEN '0-1000'
          WHEN daily_calories < 2000 THEN '1000-2000'
          WHEN daily_calories < 3000 THEN '2000-3000'
          ELSE '3000+'
        END as \`range\`,
        COUNT(*) as count
      FROM (
        SELECT user_id, SUM(calories) as daily_calories
        FROM food_logs
        WHERE DATE(created_at) = CURDATE()
        GROUP BY user_id
      ) as daily_totals
      GROUP BY \`range\`
    `);

    res.json({
      systemStats: {
        totalUsers,
        totalFoodEntries,
        totalExerciseEntries,
        totalCaloriesConsumed,
        totalCaloriesBurned,
        avgCaloriesPerUser,
        activeUsersToday
      },
      popularFoods,
      popularExercises,
      dailyActivity,
      calorieDistribution
    });

  } catch (error) {
    console.error('❌ Error in getSystemStats:', {
      message: error.message,
      code: error.code,
      errno: error.errno,
      sqlState: error.sqlState,
      sqlMessage: error.sqlMessage
    });

    res.status(500).json({
      error: error.sqlMessage || error.message || 'Database query failed',
      code: error.code,
      sqlState: error.sqlState
    });
  }
};

// 🍔 GET POPULAR FOODS
exports.getPopularFoods = async (req, res) => {
  let connection;
  try {
    connection = await pool.getConnection();
    const [results] = await connection.query(`
      SELECT name, COUNT(*) as count, SUM(calories) as totalCalories
      FROM food_logs
      GROUP BY name
      ORDER BY count DESC
      LIMIT 5
    `);
    res.json(results);
  } catch (error) {
    console.error('❌ Error fetching popular foods:', error);
    res.status(500).json({ error: 'Failed to fetch popular foods' });
  } finally {
    if (connection) {
      try {
        await connection.release();
      } catch (releaseError) {
        console.error('Error releasing connection:', releaseError);
      }
    }
  }
};

// 🏃 GET POPULAR EXERCISES
exports.getPopularExercises = async (req, res) => {
  let connection;
  try {
    connection = await pool.getConnection();
    const [results] = await connection.query(`
      SELECT activity_name, COUNT(*) as count, SUM(calories_burned) as totalBurned
      FROM exercise_entries
      GROUP BY activity_name
      ORDER BY count DESC
      LIMIT 5
    `);
    res.json(results);
  } catch (error) {
    console.error('❌ Error fetching popular exercises:', error);
    res.status(500).json({ error: 'Failed to fetch popular exercises' });
  } finally {
    if (connection) {
      try {
        await connection.release();
      } catch (releaseError) {
        console.error('Error releasing connection:', releaseError);
      }
    }
  }
};

// 📅 GET DAILY ACTIVITY
exports.getDailyActivity = async (req, res) => {
  let connection;
  try {
    connection = await pool.getConnection();
    const [foodActivity] = await connection.query(`
      SELECT DATE(created_at) as date, COUNT(*) as count
      FROM food_logs
      GROUP BY DATE(created_at)
      ORDER BY date DESC
      LIMIT 7
    `);

    const [exerciseActivity] = await connection.query(`
      SELECT DATE(timestamp) as date, COUNT(*) as count
      FROM exercise_entries
      GROUP BY DATE(timestamp)
      ORDER BY date DESC
      LIMIT 7
    `);

    res.json({
      foodActivity,
      exerciseActivity
    });
  } catch (error) {
    console.error('❌ Error fetching daily activity:', error);
    res.status(500).json({ error: 'Failed to fetch daily activity' });
  } finally {
    if (connection) {
      try {
        await connection.release();
      } catch (releaseError) {
        console.error('Error releasing connection:', releaseError);
      }
    }
  }
};

// 🔥 GET CALORIE DISTRIBUTION
exports.getCalorieDistribution = async (req, res) => {
  try {
    const [results] = await pool.query(`
      SELECT 
        CASE 
          WHEN daily_calories < 1000 THEN '0-1000'
          WHEN daily_calories < 2000 THEN '1000-2000'
          WHEN daily_calories < 3000 THEN '2000-3000'
          ELSE '3000+'
        END as \`range\`,
        COUNT(*) as count
      FROM (
        SELECT user_id, SUM(calories) as daily_calories
        FROM food_logs
        WHERE DATE(created_at) = CURDATE()
        GROUP BY user_id
      ) as daily_totals
      GROUP BY \`range\`
    `);
    res.json(results);
  } catch (error) {
    console.error('❌ Error fetching calorie distribution:', error);
    res.status(500).json({ error: 'Failed to fetch calorie distribution' });
  }
};
