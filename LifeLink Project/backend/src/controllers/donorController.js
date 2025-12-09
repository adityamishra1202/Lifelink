const db = require('../database');

// Helper function to calculate age from date of birth
function calculateAge(dob) {
  if (!dob) return null;
  const birthDate = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}

// Helper function to format donor with age
function formatDonor(donor) {
  return {
    ...donor,
    _id: donor.id,
    age: calculateAge(donor.dob),
  };
}

// Add a new donor
const addDonor = async (req, res) => {
  try {
    const { name, email, phone, bloodGroup, city, state, dob, lastDonated, address } = req.body;
    
    const result = await db.runAsync(
      `INSERT INTO donors (name, email, phone, bloodGroup, city, state, dob, lastDonated, address)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, email, phone, bloodGroup, city, state, dob || null, lastDonated || null, address || null]
    );
    
    const donor = await db.getAsync('SELECT * FROM donors WHERE id = ?', [result.lastID]);
    res.status(201).json(formatDonor(donor));
  } catch (err) {
    if (err.message && err.message.includes('UNIQUE constraint')) {
      res.status(400).json({ message: 'Email already exists' });
    } else {
      res.status(400).json({ message: err.message });
    }
  }
};

// Get all donors
const getAllDonors = async (req, res) => {
  try {
    const donors = await db.allAsync('SELECT * FROM donors ORDER BY createdAt DESC');
    res.json(donors.map(formatDonor));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get donor by ID
const getDonorById = async (req, res) => {
  try {
    const donor = await db.getAsync('SELECT * FROM donors WHERE id = ?', [req.params.id]);
    
    if (!donor) {
      return res.status(404).json({ message: 'Donor not found' });
    }
    
    res.json(formatDonor(donor));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update donor
const updateDonor = async (req, res) => {
  try {
    const { name, email, phone, bloodGroup, city, state, dob, lastDonated, address } = req.body;
    
    const result = await db.runAsync(
      `UPDATE donors 
       SET name = ?, email = ?, phone = ?, bloodGroup = ?, city = ?, state = ?, dob = ?, lastDonated = ?, address = ?
       WHERE id = ?`,
      [name, email, phone, bloodGroup, city, state, dob || null, lastDonated || null, address || null, req.params.id]
    );
    
    if (result.changes === 0) {
      return res.status(404).json({ message: 'Donor not found' });
    }
    
    const donor = await db.getAsync('SELECT * FROM donors WHERE id = ?', [req.params.id]);
    res.json(formatDonor(donor));
  } catch (err) {
    if (err.message && err.message.includes('UNIQUE constraint')) {
      res.status(400).json({ message: 'Email already exists' });
    } else {
      res.status(500).json({ message: err.message });
    }
  }
};

// Delete donor
const deleteDonor = async (req, res) => {
  try {
    const result = await db.runAsync('DELETE FROM donors WHERE id = ?', [req.params.id]);
    
    if (result.changes === 0) {
      return res.status(404).json({ message: 'Donor not found' });
    }
    
    res.json({ message: 'Donor deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Search donors
const searchDonors = async (req, res) => {
  try {
    let query = 'SELECT * FROM donors WHERE 1=1';
    const params = [];
    
    if (req.query.query) {
      const searchTerm = `%${req.query.query}%`;
      query += ' AND (name LIKE ? OR city LIKE ? OR state LIKE ? OR bloodGroup LIKE ?)';
      params.push(searchTerm, searchTerm, searchTerm, searchTerm);
    } else {
      if (req.query.city) {
        query += ' AND city LIKE ?';
        params.push(`%${req.query.city}%`);
      }
      if (req.query.state) {
        query += ' AND state LIKE ?';
        params.push(`%${req.query.state}%`);
      }
      if (req.query.bloodGroup) {
        query += ' AND bloodGroup = ?';
        params.push(req.query.bloodGroup);
      }
      if (req.query.name) {
        query += ' AND name LIKE ?';
        params.push(`%${req.query.name}%`);
      }
    }
    
    query += ' ORDER BY createdAt DESC';
    
    const donors = await db.allAsync(query, params);
    res.json(donors.map(formatDonor));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  addDonor,
  getAllDonors,
  getDonorById,
  updateDonor,
  deleteDonor,
  searchDonors,
};
