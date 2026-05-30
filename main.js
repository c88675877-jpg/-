const { app, BrowserWindow, ipcMain } = require('electron')
const path = require('path')
const { closeDB } = require('./database/db')
const queries = require('./database/queries')

let mainWindow

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  })

  if (process.env.NODE_ENV === 'development' || process.argv.includes('--dev')) {
    mainWindow.loadURL('http://localhost:5173')
    mainWindow.webContents.openDevTools()
  } else {
    mainWindow.loadFile(path.join(__dirname, 'dist', 'index.html'))
  }
}

// Register IPC handlers
ipcMain.handle('expense:add', (_event, data) => queries.addExpense(data))
ipcMain.handle('expense:list', (_event, filters) => queries.listExpenses(filters))
ipcMain.handle('expense:summary', (_event, { year, month }) => queries.getMonthlySummary(year, month))
ipcMain.handle('expense:delete', (_event, { id }) => queries.deleteExpense(id))

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  closeDB()
  if (process.platform !== 'darwin') app.quit()
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow()
})
