const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const env = require('./env');

const dbPath = path.resolve(__dirname, '..', env.DATABASE_PATH || 'database.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) console.error('Database connection error:', err);
  else console.log('✅ Connected to SQLite database');
});

// Buat tabel users (contoh)
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    username TEXT UNIQUE,
    email TEXT UNIQUE,
    password_hash TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

module.exports = db;
