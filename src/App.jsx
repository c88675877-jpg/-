import { useCallback } from 'react'
import AddExpense from './components/AddExpense'
import ExpenseList from './components/ExpenseList'
import Summary from './components/Summary'

export default function App() {
  const handleAdded = useCallback(() => {
    // Trigger refresh on other components
    if (window.__refreshExpenses) window.__refreshExpenses()
    if (window.__refreshSummary) window.__refreshSummary()
  }, [])

  return (
    <div className="app">
      <header className="app-header">
        <h1>💰 我的记账工具</h1>
      </header>
      <main className="app-main">
        <section className="panel panel-add">
          <AddExpense onAdded={handleAdded} />
        </section>
        <section className="panel panel-summary">
          <Summary />
        </section>
        <section className="panel panel-list">
          <ExpenseList />
        </section>
      </main>
    </div>
  )
}
