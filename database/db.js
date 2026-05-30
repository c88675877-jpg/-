const Database = require('better-sqlite3')
const path = require('path')
const { app } = require('electron')

let db
let dbPath

function getDBPath() {
  if (!dbPath) {
    dbPath = path.join(app.getPath('userData'), 'expenses.db')
  }
  return dbPath
}

function getDB() {
  if (!db) {
    db = new Database(getDBPath())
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
