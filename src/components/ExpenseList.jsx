import { useState, useEffect, useCallback } from 'react'

export default function ExpenseList() {
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const data = await window.electronAPI.listExpenses()
      setExpenses(data)
    } catch (err) {
      console.error('加载流水失败', err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  // Expose refresh for parent to call after adding
  useEffect(() => {
    window.__refreshExpenses = load
    return () => { delete window.__refreshExpenses }
  }, [load])

  async function handleDelete(id) {
    if (!confirm('确定删除这条记录？')) return
    try {
      await window.electronAPI.deleteExpense(id)
      load()
    } catch (err) {
      alert('删除失败: ' + err.message)
    }
  }

  if (loading) return <div className="loading">加载中...</div>

  return (
    <div className="expense-list">
      <h2>流水明细</h2>
      {expenses.length === 0 ? (
        <p className="empty">暂无记录</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>日期</th>
              <th>分类</th>
              <th>金额</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map(e => (
              <tr key={e.id}>
                <td>{e.date}</td>
                <td><span className="category-tag">{e.category}</span></td>
                <td className="amount">¥{e.amount.toFixed(2)}</td>
                <td>
                  <button className="btn-delete" onClick={() => handleDelete(e.id)}>
                    删除
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
