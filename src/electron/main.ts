import { app, BrowserWindow, ipcMain } from 'electron';
import * as path from 'path';
import { Database } from './database';

let mainWindow: BrowserWindow | null = null;
let database: Database;

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1024,
    minHeight: 768,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    backgroundColor: '#1a1a2e',
    titleBarStyle: 'hiddenInset',
    show: false
  });

  // Load Angular app
  const isDev = !app.isPackaged;
  if (isDev) {
    mainWindow.loadURL('http://localhost:4200');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../browser/index.html'));
  }

  mainWindow.once('ready-to-show', () => {
    mainWindow?.show();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// Initialize database and IPC handlers
function initializeApp(): void {
  database = new Database();

  // Character CRUD operations
  ipcMain.handle('db:getAllCharacters', () => {
    return database.getAllCharacters();
  });

  ipcMain.handle('db:getCharacter', (_, id: number) => {
    return database.getCharacter(id);
  });

  ipcMain.handle('db:createCharacter', (_, character: any) => {
    return database.createCharacter(character);
  });

  ipcMain.handle('db:updateCharacter', (_, id: number, character: any) => {
    return database.updateCharacter(id, character);
  });

  ipcMain.handle('db:deleteCharacter', (_, id: number) => {
    return database.deleteCharacter(id);
  });

  // Abilities
  ipcMain.handle('db:getAbilities', (_, characterId: number) => {
    return database.getAbilities(characterId);
  });

  ipcMain.handle('db:saveAbilities', (_, characterId: number, abilities: any[]) => {
    return database.saveAbilities(characterId, abilities);
  });

  // Disciplines
  ipcMain.handle('db:getDisciplines', (_, characterId: number) => {
    return database.getDisciplines(characterId);
  });

  ipcMain.handle('db:saveDisciplines', (_, characterId: number, disciplines: any[]) => {
    return database.saveDisciplines(characterId, disciplines);
  });

  // Backgrounds
  ipcMain.handle('db:getBackgrounds', (_, characterId: number) => {
    return database.getBackgrounds(characterId);
  });

  ipcMain.handle('db:saveBackgrounds', (_, characterId: number, backgrounds: any[]) => {
    return database.saveBackgrounds(characterId, backgrounds);
  });

  // Merits & Flaws
  ipcMain.handle('db:getMeritsFlaws', (_, characterId: number) => {
    return database.getMeritsFlaws(characterId);
  });

  ipcMain.handle('db:saveMeritsFlaws', (_, characterId: number, meritsFlaws: any[]) => {
    return database.saveMeritsFlaws(characterId, meritsFlaws);
  });
}

app.whenReady().then(() => {
  initializeApp();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
