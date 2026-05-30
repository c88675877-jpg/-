const Database = require('better-sqlite3')
const path = require('path')
const { app } = require('electron')

const DB_PATH = path.join(app.getPath('userData'), 'expenses.db')

let db

function getDB() {
  if (!db) {
    db = new Database(DB_PATH)
    db.pragma('journal_mode = WAL')
    db.exec(`
      CREATE TABLE IF NOT EXISTS expenses (
        id         INTEGER PRIMARY KEY AUTOINCREMENT,
        amount     REAL    NOT NULL CHECK(amount > 0),
        category   TEXT    NOT NULL,
        date       TEXT    NOT NULL,
        created_at TEXT    DEFAULT (datetime('now', 'localtime'))
      )
    `)
  }
  return db
}

function closeDB() {
  if (db) {
    db.close()
    db = null
  }
}

module.exports = { getDB, closeDB }
