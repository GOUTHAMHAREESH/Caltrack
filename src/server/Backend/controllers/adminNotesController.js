const { pool } = require('../config/db');

// Get admin notes for a user
exports.getUserNotes = async (req, res) => {
  const { userId } = req.params;
  try {
    const [notes] = await pool.query(
      'SELECT an.*, u.username as admin_username FROM admin_notes an JOIN users u ON an.admin_id = u.id WHERE an.user_id = ? ORDER BY an.created_at DESC',
      [userId]
    );
    res.json(notes);
  } catch (error) {
    console.error('Error fetching admin notes:', error);
    res.status(500).json({ error: error.message });
  }
};

// Add admin note
exports.addNote = async (req, res) => {
  const { user_id, admin_id, note_text, category } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO admin_notes (user_id, admin_id, note_text, category) VALUES (?, ?, ?, ?)',
      [user_id, admin_id, note_text, category]
    );
    res.status(201).json({ id: result.insertId, message: 'Note added successfully' });
  } catch (error) {
    console.error('Error adding admin note:', error);
    res.status(500).json({ error: error.message });
  }
};

// Update admin note
exports.updateNote = async (req, res) => {
  const { noteId } = req.params;
  const { note_text, category } = req.body;
  try {
    await pool.query(
      'UPDATE admin_notes SET note_text = ?, category = ? WHERE id = ?',
      [note_text, category, noteId]
    );
    res.json({ message: 'Note updated successfully' });
  } catch (error) {
    console.error('Error updating admin note:', error);
    res.status(500).json({ error: error.message });
  }
};

// Delete admin note
exports.deleteNote = async (req, res) => {
  const { noteId } = req.params;
  try {
    await pool.query('DELETE FROM admin_notes WHERE id = ?', [noteId]);
    res.json({ message: 'Note deleted successfully' });
  } catch (error) {
    console.error('Error deleting admin note:', error);
    res.status(500).json({ error: error.message });
  }
};