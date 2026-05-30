const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  addExpense: (data) => ipcRenderer.invoke('expense:add', data),
  listExpenses: (filters) => ipcRenderer.invoke('expense:list', filters),
  getSummary: (year, month) => ipcRenderer.invoke('expense:summary', { year, month }),
  deleteExpense: (id) => ipcRenderer.invoke('expense:delete', { id })
})
