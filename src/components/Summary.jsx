import { useState, useEffect, useCallback } from 'react'

function now() {
  const d = new Date()
  return { year: d.getFullYear(), month: d.getMonth() + 1 }
}

export default function Summary() {
  const { year: y, month: m } = now()
  const [year, setYear] = useState(y)
  const [month, setMonth] = useState(m)
  const [data, setData] = useState(null)

  function goPrevMonth() {
    if (month === 1) {
      setYear(y => y - 1)
      setMonth(12)
    } else {
      setMonth(m => m - 1)
    }
  }

  function goNextMonth() {
    if (month === 12) {
      setYear(y => y + 1)
      setMonth(1)
    } else {
      setMonth(m => m + 1)
    }
  }

  const load = useCallback(async () => {
    try {
      const result = await window.electronAPI.getSummary(year, month)
      setData(result)
    } catch (err) {
      console.error('加载统计失败', err)
    }
  }, [year, month])

  useEffect(() => { load() }, [load])

  // Refresh when parent triggers
  useEffect(() => {
    window.__refreshSummary = load
    return () => { delete window.__refreshSummary }
  }, [load])

  return (
    <div className="summary">
      <h2>月度概览</h2>
      <div className="summary-nav">
        <button onClick={goPrevMonth}>
          ← 上月
        </button>
        <span>{year}年{month}月</span>
        <button onClick={goNextMonth}>
          下月 →
        </button>
      </div>
      {data && (
        <>
          <div className="total-expense">
            总支出：<strong>¥{data.total.toFixed(2)}</strong>
          </div>
          {data.byCategory.length > 0 ? (
            <div className="category-breakdown">
              {data.byCategory.map(c => (
                <div key={c.category} className="category-row">
                  <span className="cat-label">{c.category}</span>
                  <div className="cat-bar-bg">
                    <div
                      className="cat-bar-fill"
                      style={{ width: `${data.total > 0 ? (c.total / data.total * 100) : 0}%` }}
                    />
                  </div>
                  <span className="cat-amount">¥{c.total.toFixed(2)}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty">本月暂无支出</p>
          )}
        </>
      )}
    </div>
  )
}
