const { getDB } = require('./db')

function addExpense({ amount, category, date }) {
  const db = getDB()
  const stmt = db.prepare(
    'INSERT INTO expenses (amount, category, date) VALUES (?, ?, ?)'
  )
  const result = stmt.run(amount, category, date)
  return { id: result.lastInsertRowid }
}

function listExpenses({ startDate, endDate, category } = {}) {
  const db = getDB()
  let sql = 'SELECT * FROM expenses WHERE 1=1'
  const params = []

  if (startDate) { sql += ' AND date >= ?'; params.push(startDate) }
  if (endDate) { sql += ' AND date <= ?'; params.push(endDate) }
  if (category) { sql += ' AND category = ?'; params.push(category) }

  sql += ' ORDER BY date DESC, id DESC'
  return db.prepare(sql).all(...params)
}

function getMonthlySummary(year, month) {
  const db = getDB()
  const monthStr = `${year}-${String(month).padStart(2, '0')}`

  const total = db.prepare(
    "SELECT COALESCE(SUM(amount), 0) as total FROM expenses WHERE strftime('%Y-%m', date) = ?"
  ).get(monthStr).total

  const byCategory = db.prepare(
    "SELECT category, SUM(amount) as total FROM expenses WHERE strftime('%Y-%m', date) = ? GROUP BY category ORDER BY total DESC"
  ).all(monthStr)

  return { total, byCategory }
}

function deleteExpense(id) {
  const db = getDB()
  db.prepare('DELETE FROM expenses WHERE id = ?').run(id)
}

module.exports = { addExpense, listExpenses, getMonthlySummary, deleteExpense }
