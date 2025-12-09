const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const { promisify } = require('util');

// Create database connection
const dbPath = path.join(__dirname, '..', 'lifelink.db');
const db = new sqlite3.Database(dbPath);

// Promisify database methods
db.runAsync = function(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) return reject(err);
      resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
};

db.getAsync = promisify(db.get.bind(db));
db.allAsync = promisify(db.all.bind(db));
db.execAsync = promisify(db.exec.bind(db));

// Initialize tables
function initializeDatabase() {
  return new Promise((resolve, reject) => {
    // Enable foreign keys
    db.run('PRAGMA foreign_keys = ON', (err) => {
      if (err) return reject(err);
      
      // Donors table
      db.run(`
        CREATE TABLE IF NOT EXISTS donors (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          email TEXT NOT NULL UNIQUE,
          phone TEXT NOT NULL,
          bloodGroup TEXT NOT NULL CHECK(bloodGroup IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-')),
          city TEXT NOT NULL,
          state TEXT NOT NULL,
          dob TEXT NOT NULL,
          lastDonated TEXT,
          address TEXT,
          createdAt TEXT DEFAULT (datetime('now'))
        )
      `, (err) => {
        if (err) return reject(err);
        
        // Receivers table
        db.run(`
          CREATE TABLE IF NOT EXISTS receivers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT NOT NULL,
            bloodGroup TEXT NOT NULL CHECK(bloodGroup IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-')),
            city TEXT NOT NULL,
            state TEXT NOT NULL,
            address TEXT,
            urgency TEXT DEFAULT 'Medium' CHECK(urgency IN ('Low', 'Medium', 'High', 'Critical')),
            unitsRequired INTEGER DEFAULT 1 CHECK(unitsRequired >= 1),
            hospitalName TEXT,
            patientName TEXT,
            relation TEXT,
            status TEXT DEFAULT 'Pending' CHECK(status IN ('Pending', 'Matched', 'Fulfilled', 'Cancelled')),
            createdAt TEXT DEFAULT (datetime('now'))
          )
        `, (err) => {
          if (err) return reject(err);
          
          // NGOs table
          db.run(`
            CREATE TABLE IF NOT EXISTS ngos (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              name TEXT NOT NULL,
              type TEXT NOT NULL CHECK(type IN ('NGO', 'Blood Bank', 'Hospital')),
              email TEXT NOT NULL,
              phone TEXT NOT NULL,
              city TEXT NOT NULL,
              state TEXT NOT NULL,
              address TEXT NOT NULL,
              pincode TEXT,
              website TEXT,
              description TEXT,
              isVerified INTEGER DEFAULT 0,
              createdAt TEXT DEFAULT (datetime('now'))
            )
          `, (err) => {
            if (err) return reject(err);
            console.log('✅ Database initialized successfully');
            resolve();
          });
        });
      });
    });
  });
}

// Initialize on load
initializeDatabase().catch(err => {
  console.error('❌ Database initialization error:', err);
});

module.exports = db;
