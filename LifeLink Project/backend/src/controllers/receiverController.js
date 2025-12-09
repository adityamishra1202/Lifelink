const db = require('../database');

// Add a new receiver
const addReceiver = async (req, res) => {
  try {
    const { name, email, phone, bloodGroup, city, state, address, urgency, unitsRequired, hospitalName, patientName, relation, status } = req.body;
    
    const result = await db.runAsync(
      `INSERT INTO receivers (name, email, phone, bloodGroup, city, state, address, urgency, unitsRequired, hospitalName, patientName, relation, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name, email, phone, bloodGroup, city, state, 
        address || null, 
        urgency || 'Medium', 
        unitsRequired || 1, 
        hospitalName || null, 
        patientName || null, 
        relation || null,
        status || 'Pending'
      ]
    );
    
    const receiver = await db.getAsync('SELECT * FROM receivers WHERE id = ?', [result.lastID]);
    res.status(201).json({ ...receiver, _id: receiver.id });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get all receivers
const getAllReceivers = async (req, res) => {
  try {
    const receivers = await db.allAsync('SELECT * FROM receivers ORDER BY createdAt DESC');
    res.json(receivers.map(r => ({ ...r, _id: r.id })));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get receiver by ID
const getReceiverById = async (req, res) => {
  try {
    const receiver = await db.getAsync('SELECT * FROM receivers WHERE id = ?', [req.params.id]);
    
    if (!receiver) {
      return res.status(404).json({ message: 'Receiver not found' });
    }
    
    res.json({ ...receiver, _id: receiver.id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update receiver
const updateReceiver = async (req, res) => {
  try {
    const { name, email, phone, bloodGroup, city, state, address, urgency, unitsRequired, hospitalName, patientName, relation, status } = req.body;
    
    const result = await db.runAsync(
      `UPDATE receivers 
       SET name = ?, email = ?, phone = ?, bloodGroup = ?, city = ?, state = ?, address = ?, 
           urgency = ?, unitsRequired = ?, hospitalName = ?, patientName = ?, relation = ?, status = ?
       WHERE id = ?`,
      [
        name, email, phone, bloodGroup, city, state, address || null,
        urgency || 'Medium', unitsRequired || 1, hospitalName || null, patientName || null, 
        relation || null, status || 'Pending', req.params.id
      ]
    );
    
    if (result.changes === 0) {
      return res.status(404).json({ message: 'Receiver not found' });
    }
    
    const receiver = await db.getAsync('SELECT * FROM receivers WHERE id = ?', [req.params.id]);
    res.json({ ...receiver, _id: receiver.id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete receiver
const deleteReceiver = async (req, res) => {
  try {
    const result = await db.runAsync('DELETE FROM receivers WHERE id = ?', [req.params.id]);
    
    if (result.changes === 0) {
      return res.status(404).json({ message: 'Receiver not found' });
    }
    
    res.json({ message: 'Receiver deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Search receivers
const searchReceivers = async (req, res) => {
  try {
    let query = 'SELECT * FROM receivers WHERE 1=1';
    const params = [];
    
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
    if (req.query.urgency) {
      query += ' AND urgency = ?';
      params.push(req.query.urgency);
    }
    if (req.query.status) {
      query += ' AND status = ?';
      params.push(req.query.status);
    }
    if (req.query.name) {
      query += ' AND name LIKE ?';
      params.push(`%${req.query.name}%`);
    }
    
    query += ' ORDER BY CASE urgency WHEN "Critical" THEN 1 WHEN "High" THEN 2 WHEN "Medium" THEN 3 ELSE 4 END, createdAt DESC';
    
    const receivers = await db.allAsync(query, params);
    res.json(receivers.map(r => ({ ...r, _id: r.id })));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  addReceiver,
  getAllReceivers,
  getReceiverById,
  updateReceiver,
  deleteReceiver,
  searchReceivers,
};
