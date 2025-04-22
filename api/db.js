const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'subscriptions.sqlite');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS subscriptions (
      telegram_id TEXT PRIMARY KEY,
      start_date TEXT,
      expires_at TEXT
    )
  `);
});

module.exports = db;