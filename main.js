const { app, BrowserWindow } = require('electron');
const path = require('path');
const fs = require('fs');
const { fork } = require('child_process');

let mainWindow;
let serverProcess;
const PORT = 3001;

function startBackend() {
  const backendDir = app.isPackaged
    ? path.join(process.resourcesPath, 'backend')
    : path.join(__dirname, 'backend');

  const candidates = ['main.js', 'index.js', 'app.js', 'server.js'].map((f) =>
    path.join(backendDir, 'dist', f)
  );
  const serverEntry = candidates.find((f) => fs.existsSync(f)) || candidates[0];

  serverProcess = fork(serverEntry, [], {
    cwd: backendDir,
    env: {
      ...process.env,
      PORT: String(PORT),
      HOSTNAME: '127.0.0.1',
      NODE_ENV: 'production'
    },
    stdio: 'pipe'
  });

  serverProcess.stdout.on('data', (data) => console.log(`[API]: ${data}`));
  serverProcess.stderr.on('data', (data) => console.error(`[API Error]: ${data}`));
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1050,
    height: 720,
    backgroundColor: '#0b0e14',
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  mainWindow.loadFile('index.html');
}

app.whenReady().then(() => {
  startBackend();
  setTimeout(createWindow, 2500);
});

app.on('window-all-closed', () => {
  if (serverProcess) serverProcess.kill();
  if (process.platform !== 'darwin') app.quit();
});
