import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods to the renderer process
contextBridge.exposeInMainWorld('electronAPI', {
  // Character operations
  getAllCharacters: () => ipcRenderer.invoke('db:getAllCharacters'),
  getCharacter: (id: number) => ipcRenderer.invoke('db:getCharacter', id),
  createCharacter: (character: any) => ipcRenderer.invoke('db:createCharacter', character),
  updateCharacter: (id: number, character: any) => ipcRenderer.invoke('db:updateCharacter', id, character),
  deleteCharacter: (id: number) => ipcRenderer.invoke('db:deleteCharacter', id),

  // Abilities
  getAbilities: (characterId: number) => ipcRenderer.invoke('db:getAbilities', characterId),
  saveAbilities: (characterId: number, abilities: any[]) => ipcRenderer.invoke('db:saveAbilities', characterId, abilities),

  // Disciplines
  getDisciplines: (characterId: number) => ipcRenderer.invoke('db:getDisciplines', characterId),
  saveDisciplines: (characterId: number, disciplines: any[]) => ipcRenderer.invoke('db:saveDisciplines', characterId, disciplines),

  // Backgrounds
  getBackgrounds: (characterId: number) => ipcRenderer.invoke('db:getBackgrounds', characterId),
  saveBackgrounds: (characterId: number, backgrounds: any[]) => ipcRenderer.invoke('db:saveBackgrounds', characterId, backgrounds),

  // Merits & Flaws
  getMeritsFlaws: (characterId: number) => ipcRenderer.invoke('db:getMeritsFlaws', characterId),
  saveMeritsFlaws: (characterId: number, meritsFlaws: any[]) => ipcRenderer.invoke('db:saveMeritsFlaws', characterId, meritsFlaws),
});

// Type declarations for TypeScript
declare global {
  interface Window {
    electronAPI: {
      getAllCharacters: () => Promise<any[]>;
      getCharacter: (id: number) => Promise<any>;
      createCharacter: (character: any) => Promise<number>;
      updateCharacter: (id: number, character: any) => Promise<void>;
      deleteCharacter: (id: number) => Promise<void>;
      getAbilities: (characterId: number) => Promise<any[]>;
      saveAbilities: (characterId: number, abilities: any[]) => Promise<void>;
      getDisciplines: (characterId: number) => Promise<any[]>;
      saveDisciplines: (characterId: number, disciplines: any[]) => Promise<void>;
      getBackgrounds: (characterId: number) => Promise<any[]>;
      saveBackgrounds: (characterId: number, backgrounds: any[]) => Promise<void>;
      getMeritsFlaws: (characterId: number) => Promise<any[]>;
      saveMeritsFlaws: (characterId: number, meritsFlaws: any[]) => Promise<void>;
    };
  }
}
