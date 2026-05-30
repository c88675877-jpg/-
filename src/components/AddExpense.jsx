import { useState } from 'react'

const CATEGORIES = ['餐饮', '交通', '购物', '娱乐', '住房', '医疗', '教育', '其他']

function today() {
  return new Date().toISOString().slice(0, 10)
}

export default function AddExpense({ onAdded }) {
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState(CATEGORIES[0])
  const [date, setDate] = useState(today())
  const [saving, setSaving] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    const num = parseFloat(amount)
    if (!num || num <= 0) return alert('请输入有效金额')
    if (date > today()) return alert('日期不能是未来')

    setSaving(true)
    try {
      await window.electronAPI.addExpense({ amount: num, category, date })
      setAmount('')
      setCategory(CATEGORIES[0])
      setDate(today())
      onAdded?.()
    } catch (err) {
      alert('保存失败: ' + err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="add-expense" onSubmit={handleSubmit}>
      <h2>快速记账</h2>
      <div className="form-row">
        <input
          type="number"
          step="0.01"
          min="0.01"
          placeholder="金额"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          required
        />
        <select value={category} onChange={e => setCategory(e.target.value)}>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <input
          type="date"
          value={date}
          max={today()}
          onChange={e => setDate(e.target.value)}
        />
        <button type="submit" disabled={saving}>
          {saving ? '保存中...' : '记一笔'}
        </button>
      </div>
    </form>
  )
}
