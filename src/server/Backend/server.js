const express = require('express');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const mysql = require('mysql'); // NEW: Added mysql module

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Set up multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Save to Uploads folder
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  }
});

const upload = multer({ storage: storage });

// Register User with ID Proof
app.post('/users/register', upload.single('id_proof'), (req, res) => {
  console.log('Received registration request:', {
    body: req.body,
    file: req.file
  });

  const { username, password, full_name, email, phone, address } = req.body;
  const idProofFilename = req.file ? req.file.filename : null;

  if (!username || !password || !full_name || !email || !phone) {
    console.error('Missing required fields:', { username, password, full_name, email, phone });
    return res.status(400).json({ error: 'All fields are required' });
  }

  const sql = `
    INSERT INTO users (username, password, full_name, email, phone, address, id_proof_path, status, role)
    VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', 'user')
  `;

  db.query(sql, [username, password, full_name, email, phone, address, idProofFilename], (err, result) => {
    if (err) {
      console.error('Error registering user:', err);
      return res.status(500).json({ error: 'Failed to register user', details: err.message });
    }
    console.log('User registered successfully:', { insertId: result.insertId });
    res.json('Success');
  });
});
// Delete user by ID
app.delete('/users/:id', (req, res) => {
  const userId = req.params.id;

  const sql = 'DELETE FROM users WHERE id = ?';

  db.query(sql, [userId], (err, result) => {
    if (err) {
      console.error('Error deleting user:', err);
      return res.status(500).json({ error: 'Failed to delete user' });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ message: 'User deleted successfully' });
  });
});

// Approve user by ID
app.put('/users/:id/approve', (req, res) => {
  const userId = req.params.id;

  const sql = `UPDATE users SET status = 'approved' WHERE id = ?`;

  db.query(sql, [userId], (err, result) => {
    if (err) {
      console.error('Error approving user:', err);
      return res.status(500).json({ error: 'Failed to approve user' });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ message: 'User approved successfully' });
  });
});
// Example GET /users/pending
app.get('/users/pending', (req, res) => {
  db.query("SELECT * FROM users WHERE status = 'pending'", (err, result) => {
    if (err) return res.status(500).json({ error: 'Failed to fetch users' });
    res.json(result);
  });
});
app.get('/users', (req, res) => {
  const sql = 'SELECT * FROM users';
  db.query(sql, (err, result) => {
    if (err) {
      console.error('Error fetching users:', err);
      return res.status(500).json({ error: 'Failed to fetch users' });
    }
    res.json(result);
  });
});

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'reactdb'
});

db.connect(err => {
    if (err) {
        console.error('Database connection failed:', err);
        return;
    }
    console.log('Connected to MySQL database');
});

// Helper function to convert 12-hour time to 24-hour format
const convertTo24Hour = (time) => {
  if (!time || typeof time !== 'string') return '';

  const trimmed = time.trim();

  // Match formats:
  // - HH:MM
  // - HH:MM:SS
  // - HH:MM AM/PM
  // - HH:MM:SS AM/PM
  const match = trimmed.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?$/i);
  if (!match) return '';

  let [, hourStr, minuteStr, secondStr, period] = match;

  let hours = parseInt(hourStr, 10);
  const minutes = parseInt(minuteStr, 10);
  const seconds = parseInt(secondStr || '0', 10);

  if (period) {
    const isPM = period.toUpperCase() === 'PM';
    if (isPM && hours < 12) hours += 12;
    if (!isPM && hours === 12) hours = 0;
  }

  return [
    hours.toString().padStart(2, '0'),
    minutes.toString().padStart(2, '0'),
    seconds.toString().padStart(2, '0'),
  ].join(':');
};

// Check cab availability
app.get('/cabs/availability', (req, res) => {
    const { date, time, passengers, cabType } = req.query;

    if (!date || !time || !passengers || !cabType) {
        return res.status(400).json({ error: 'Missing required parameters' });
    }

    const formattedTime = convertTo24Hour(time);
    console.log('Received /cabs/availability query:', { date, time: formattedTime, passengers, cabType });

    const query = `
        SELECT c.*
        FROM cabs c
        WHERE c.vehicleType = ?
          AND c.seatingCapacity >= ?
          AND c.isAvailable = 1
          AND c.cabId NOT IN (
            SELECT cabId FROM pending_bookings WHERE date = ? AND time = ?
            UNION
            SELECT cabId FROM bookings WHERE date = ? AND time = ?
          )
    `;

    db.query(query, [cabType, passengers, date, formattedTime, date, formattedTime], (err, results) => {
        if (err) {
            console.error('Error checking availability:', err);
            return res.status(500).json({ error: 'Internal server error' });
        }
        console.log('Availability results:', results);
        res.json({ availableCabs: results.length, cabs: results });
    });
});

// Get all cabs
app.get('/cabs', (req, res) => {
    const query = 'SELECT * FROM cabs';
    db.query(query, (err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(results);
        }
    });
});

// Get single cab by cabId
app.get('/cabs/:cabId', (req, res) => {
    const cabId = req.params.cabId;
    const sql = 'SELECT * FROM cabs WHERE cabId = ?';

    db.query(sql, [cabId], (err, result) => {
        if (err) {
            res.status(500).json({ error: 'Failed to fetch cab' });
        } else if (result.length === 0) {
            res.status(404).json({ error: 'Cab not found' });
        } else {
            res.json(result[0]);
        }
    });
});

// Book a cab
app.post('/book', (req, res) => {
    const { cabId, formattedDate, selectedTime, username, phone, destination } = req.body;

    console.log('Incoming booking request:', req.body);

    const formattedTime = convertTo24Hour(selectedTime);
    console.log('Formatted Time:', formattedTime);

    const checkQuery = `
    SELECT cabId, date, time FROM pending_bookings WHERE cabId = ? AND date = ? AND time = ?
    UNION
    SELECT cabId, date, time FROM bookings WHERE cabId = ? AND date = ? AND time = ?
`;

    db.query(checkQuery, [cabId, formattedDate, formattedTime, cabId, formattedDate, formattedTime], (checkErr, result) => {
        if (checkErr) {
            console.error('Check query error:', checkErr);
            return res.status(500).json({ error: 'Internal server error during check' });
        }

        if (result.length > 0) {
            return res.status(409).json({ error: 'Cab already booked at that date and time' });
        }

        const insertQuery = `
            INSERT INTO pending_bookings (cabId, date, time, username, phone, destination)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        const values = [cabId, formattedDate, formattedTime, username, phone, destination];

        db.query(insertQuery, values, (insertErr, data) => {
            if (insertErr) {
                console.error('Insert query error:', insertErr);
                return res.status(500).json({ error: 'Internal server error during booking' });
            }
            res.status(200).json({ message: 'Cab booking requested successfully', bookingId: data.insertId });
        });
    });
});

// Fetch bookings for a specific user
app.get('/bookings/:username', (req, res) => {
    const username = req.params.username;
    const query = `
        SELECT id, cabId, date, time, username, phone, destination, status 
        FROM pending_bookings
        WHERE username = ?
        UNION
        SELECT id, cabId, date, time, username, phone, destination, 'accepted' as status 
        FROM bookings
        WHERE username = ?
    `;
    db.query(query, [username, username], (err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(results);
        }
    });
});

app.delete('/api/bookings/:id', (req, res) => {
  const bookingId = req.params.id;

  const deleteFromPending = 'DELETE FROM pending_bookings WHERE id = ?';
  const deleteFromAccepted = 'DELETE FROM bookings WHERE id = ?';

  db.query(deleteFromPending, [bookingId], (err, result) => {
    if (err) {
      console.error('Error deleting from pending_bookings:', err);
      return res.status(500).json({ message: 'Failed to cancel booking' });
    }

    if (result.affectedRows > 0) {
      return res.status(200).json({ message: 'Pending booking canceled successfully' });
    }

    // Try deleting from bookings if not found in pending_bookings
    db.query(deleteFromAccepted, [bookingId], (err2, result2) => {
      if (err2) {
        console.error('Error deleting from bookings:', err2);
        return res.status(500).json({ message: 'Failed to cancel booking' });
      }

      if (result2.affectedRows === 0) {
        return res.status(404).json({ message: 'Booking not found' });
      }

      res.status(200).json({ message: 'Accepted booking canceled successfully' });
    });
  });
});

// User login
app.post('/login', (req, res) => {
    const sql = 'SELECT * FROM users WHERE username = ? AND password = ? AND status = "approved"';
    db.query(sql, [req.body.username, req.body.password], (err, data) => {
        if (err) {
            return res.json('Error');
        }
        if (data.length > 0) {
            return res.json({ status: 'Success', role: data[0].role });
        } else {
            return res.json('No record');
        }
    });
});

// Admin: Approve/Reject user registration
app.put('/users/:username', (req, res) => {
    const { status } = req.body;
    const username = req.params.username;
    const sql = 'UPDATE users SET status = ? WHERE username = ?';
    db.query(sql, [status, username], (err, result) => {
        if (err) {
            res.status(500).json({ error: 'Internal server error' });
        } else if (result.affectedRows === 0) {
            res.status(404).json({ error: 'User not found' });
        } else {
            res.status(200).json({ message: `User ${status}` });
        }
    });
});

// Fetch all pending users (admin)
app.get('/users/pending', (req, res) => {
    const query = 'SELECT username, status FROM users WHERE status = "pending"';
    db.query(query, (err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(results);
        }
    });
});

// Fetch all bookings (admin)
app.get('/bookings', (req, res) => {
    const query = `
        SELECT id, cabId, date, time, username, phone, destination, status FROM pending_bookings
        UNION
        SELECT id, cabId, date, time, username, phone, destination, 'accepted' as status FROM bookings
    `;
    db.query(query, (err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(results);
        }
    });
});

// Admin: Approve/Reject booking
app.put('/bookings/:id', (req, res) => {
    const id = req.params.id;
    const { status } = req.body;

    if (!id || !status) {
        return res.status(400).json({ error: 'ID and status are required' });
    }

    if (status === 'accepted') {
        const insertQuery = `
            INSERT INTO bookings (id, cabId, date, time, username, phone, destination)
            SELECT id, cabId, date, time, username, phone, destination
            FROM pending_bookings
            WHERE id = ?
        `;
        const deleteQuery = 'DELETE FROM pending_bookings WHERE id = ?';

        db.beginTransaction(err => {
            if (err) {
                return res.status(500).json({ error: 'Transaction error' });
            }

            db.query(insertQuery, [id], (insertErr, insertResult) => {
                if (insertErr) {
                    return db.rollback(() => {
                        res.status(500).json({ error: 'Internal server error' });
                    });
                }

                db.query(deleteQuery, [id], (deleteErr, deleteResult) => {
                    if (deleteErr) {
                        return db.rollback(() => {
                            res.status(500).json({ error: 'Internal server error' });
                        });
                    }

                    db.commit(commitErr => {
                        if (commitErr) {
                            return db.rollback(() => {
                                res.status(500).json({ error: 'Internal server error' });
                            });
                        }
                        res.status(200).json({ message: 'Booking approved' });
                    });
                });
            });
        });
    } else if (status === 'declined') {
        const updateQuery = 'UPDATE pending_bookings SET status = ? WHERE id = ?';
        db.query(updateQuery, [status, id], (err, result) => {
            if (err) {
                res.status(500).json({ error: 'Internal server error' });
            } else if (result.affectedRows === 0) {
                res.status(404).json({ error: 'Booking not found' });
            } else {
                res.status(200).json({ message: 'Booking declined' });
            }
        });
    }
});

// Sort cabs
app.get('/cabs/sort/:criteria', (req, res) => {
    const criteria = req.params.criteria;
    let query = 'SELECT * FROM cabs';
    if (criteria === 'price') {
        query += ' ORDER BY pricePerKm';
    } else if (criteria === 'seating') {
        query += ' ORDER BY seatingCapacity';
    } else if (criteria === 'fuel') {
        query += ' ORDER BY fuelType';
    } else {
        return res.status(400).json({ error: 'Invalid sort criteria' });
    }
    db.query(query, (err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(results);
        }
    });
});

// Filter cabs
app.get('/cabs/filter/:criteria/:value', (req, res) => {
    const criteria = req.params.criteria;
    const value = req.params.value;
    let query = 'SELECT * FROM cabs WHERE ';
    if (criteria === 'fuel') {
        query += 'fuelType = ?';
    } else if (criteria === 'seating') {
        query += 'seatingCapacity = ?';
    } else if (criteria === 'available') {
        query += 'isAvailable = ?';
    } else {
        return res.status(400).json({ error: 'Invalid filter criteria' });
    }
    db.query(query, [value], (err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(results);
        }
    });
});

// Admin: Add cab
app.post('/cabs/add', (req, res) => {
    const { cabId, model, fuelType, seatingCapacity, pricePerKm, imageUrl, vehicleType } = req.body;
    const isAvailableValue = req.body.isAvailable ? 1 : 0;
    const sql = 'INSERT INTO cabs (cabId, model, fuelType, seatingCapacity, pricePerKm, isAvailable, image_url, vehicleType) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
    const values = [cabId, model, fuelType, seatingCapacity, pricePerKm, isAvailableValue, imageUrl, vehicleType];

    db.query(sql, values, (err, result) => {
        if (err) {
            console.error('Error adding cab:', err);
            res.status(500).json({ error: err.sqlMessage || 'Failed to add cab' });
        } else {
            res.status(200).json({ message: 'Cab added successfully', data: result });
        }
    });
});

// Admin: Update cab
app.put('/cabs/:cabId', (req, res) => {
    const { model, fuelType, seatingCapacity, pricePerKm, isAvailable, imageUrl, vehicleType } = req.body;
    const cabId = req.params.cabId;
    const sql = 'UPDATE cabs SET model = ?, fuelType = ?, seatingCapacity = ?, pricePerKm = ?, isAvailable = ?, image_url = ?, vehicleType = ? WHERE cabId = ?';
    const values = [model, fuelType, seatingCapacity, pricePerKm, isAvailable, imageUrl, vehicleType, cabId];

    db.query(sql, values, (err, result) => {
        if (err) {
            res.status(500).json({ error: 'Failed to update cab' });
        } else if (result.affectedRows === 0) {
            res.status(404).json({ error: 'Cab not found' });
        } else {
            res.status(200).json({ message: 'Cab updated' });
        }
    });
});

// Admin: Delete cab
app.delete('/cabs/:cabId', (req, res) => {
    const cabId = req.params.cabId;
    const sql = 'DELETE FROM cabs WHERE cabId = ?';

    db.query(sql, [cabId], (err, result) => {
        if (err) {
            res.status(500).json({ error: 'Failed to delete cab' });
        } else if (result.affectedRows === 0) {
            res.status(404).json({ error: 'Cab not found' });
        } else {
            res.status(200).json({ message: 'Cab deleted' });
        }
    });
});

// Submit complaint
app.post('/api/complaints', (req, res) => {
    const { username, cabId, complaint } = req.body;
    const sql = 'INSERT INTO complaints (username, cabId, complaint) VALUES (?, ?, ?)';
    db.query(sql, [username, cabId, complaint], (err, result) => {
        if (err) {
            res.status(500).json({ error: 'Failed to submit complaint' });
        } else {
            res.status(200).json({ message: 'Complaint submitted' });
        }
    });
});

app.get('/api/complaints', (req, res) => {
    const query = 'SELECT * FROM complaints';
    db.query(query, (err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(results);
        }
    });
});

// DELETE complaint by ID
app.delete('/api/complaints/:id', (req, res) => {
    const complaintId = req.params.id;
    const sql = 'DELETE FROM complaints WHERE id = ?';

    db.query(sql, [complaintId], (err, result) => {
        if (err) {
            console.error('Error deleting complaint:', err);
            res.status(500).json({ error: 'Failed to delete complaint' });
        } else {
            res.status(200).json({ message: 'Complaint deleted successfully' });
        }
    });
});

app.listen(8081, () => {
    console.log('Server running on port 8081');
});