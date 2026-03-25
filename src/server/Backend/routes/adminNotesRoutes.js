const express = require('express');
const router = express.Router();
const adminNotesController = require('../controllers/adminNotesController');

// Get admin notes for a user
router.get('/user/:userId', adminNotesController.getUserNotes);

// Add new note
router.post('/', adminNotesController.addNote);

// Update note
router.patch('/:noteId', adminNotesController.updateNote);

// Delete note
router.delete('/:noteId', adminNotesController.deleteNote);

module.exports = router;