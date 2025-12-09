const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Initialize SQLite database
const db = require('./database');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const donorRoutes = require('./routes/donorRoutes');
const receiverRoutes = require('./routes/receiverRoutes');
const ngoRoutes = require('./routes/ngoRoutes');
const matchingRoutes = require('./routes/matchingRoutes');

app.use('/api/donors', donorRoutes);
app.use('/api/receivers', receiverRoutes);
app.use('/api/ngos', ngoRoutes);
app.use('/api/matching', matchingRoutes);

// Base route
app.get('/', (req, res) => {
  res.send('LifeLink backend is running successfully!');
});

const PORT = process.env.PORT || 5000;

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 API available at http://localhost:${PORT}`);
});
