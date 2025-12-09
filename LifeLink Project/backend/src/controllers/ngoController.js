const db = require('../database');

// Add a new NGO
const addNGO = async (req, res) => {
  try {
    const { name, type, email, phone, city, state, address, pincode, website, description, isVerified } = req.body;
    
    const result = await db.runAsync(
      `INSERT INTO ngos (name, type, email, phone, city, state, address, pincode, website, description, isVerified)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name, type, email, phone, city, state, address, 
        pincode || null, website || null, description || null, isVerified ? 1 : 0
      ]
    );
    
    const ngo = await db.getAsync('SELECT * FROM ngos WHERE id = ?', [result.lastID]);
    res.status(201).json({ ...ngo, _id: ngo.id, isVerified: ngo.isVerified === 1 });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get all NGOs
const getAllNGOs = async (req, res) => {
  try {
    const ngos = await db.allAsync('SELECT * FROM ngos ORDER BY name ASC');
    res.json(ngos.map(n => ({ ...n, _id: n.id, isVerified: n.isVerified === 1 })));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get NGOs by region (city/state)
const getNGOsByRegion = async (req, res) => {
  try {
    let query = 'SELECT * FROM ngos WHERE 1=1';
    const params = [];
    
    if (req.query.city) {
      query += ' AND city LIKE ?';
      params.push(`%${req.query.city}%`);
    }
    if (req.query.state) {
      query += ' AND state LIKE ?';
      params.push(`%${req.query.state}%`);
    }
    
    query += ' ORDER BY name ASC';
    
    const ngos = await db.allAsync(query, params);
    res.json(ngos.map(n => ({ ...n, _id: n.id, isVerified: n.isVerified === 1 })));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get NGO by ID
const getNGOById = async (req, res) => {
  try {
    const ngo = await db.getAsync('SELECT * FROM ngos WHERE id = ?', [req.params.id]);
    
    if (!ngo) {
      return res.status(404).json({ message: 'NGO not found' });
    }
    
    res.json({ ...ngo, _id: ngo.id, isVerified: ngo.isVerified === 1 });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update NGO
const updateNGO = async (req, res) => {
  try {
    const { name, type, email, phone, city, state, address, pincode, website, description, isVerified } = req.body;
    
    const result = await db.runAsync(
      `UPDATE ngos 
       SET name = ?, type = ?, email = ?, phone = ?, city = ?, state = ?, address = ?, 
           pincode = ?, website = ?, description = ?, isVerified = ?
       WHERE id = ?`,
      [
        name, type, email, phone, city, state, address, 
        pincode || null, website || null, description || null, 
        isVerified ? 1 : 0, req.params.id
      ]
    );
    
    if (result.changes === 0) {
      return res.status(404).json({ message: 'NGO not found' });
    }
    
    const ngo = await db.getAsync('SELECT * FROM ngos WHERE id = ?', [req.params.id]);
    res.json({ ...ngo, _id: ngo.id, isVerified: ngo.isVerified === 1 });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete NGO
const deleteNGO = async (req, res) => {
  try {
    const result = await db.runAsync('DELETE FROM ngos WHERE id = ?', [req.params.id]);
    
    if (result.changes === 0) {
      return res.status(404).json({ message: 'NGO not found' });
    }
    
    res.json({ message: 'NGO deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  addNGO,
  getAllNGOs,
  getNGOsByRegion,
  getNGOById,
  updateNGO,
  deleteNGO,
};
