const { app, BrowserWindow } = require('electron');
require('./server.js');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 760,
    title: 'Football Game [MAIN] [127.0.0.1]',
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });
  win.loadURL('http://127.0.0.1:3000');
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});