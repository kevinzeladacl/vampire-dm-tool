import { Injectable } from '@angular/core';
import { Character, Ability, Discipline, Background, MeritFlaw, FullCharacter } from '../models/character.model';
import { ALL_ABILITIES } from '../constants/v20-data';

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {
  private isElectron = !!(window as any).electronAPI;
  private localStorageKey = 'vampire-dm-characters';

  private get api() {
    return (window as any).electronAPI;
  }

  // LocalStorage fallback for browser mode
  private getLocalData(): { characters: FullCharacter[] } {
    const data = localStorage.getItem(this.localStorageKey);
    return data ? JSON.parse(data) : { characters: [] };
  }

  private saveLocalData(data: { characters: FullCharacter[] }): void {
    localStorage.setItem(this.localStorageKey, JSON.stringify(data));
  }

  private getNextId(): number {
    const data = this.getLocalData();
    const maxId = data.characters.reduce((max, c) => Math.max(max, c.id || 0), 0);
    return maxId + 1;
  }

  // Character operations
  async getAllCharacters(): Promise<Character[]> {
    if (this.isElectron) {
      return this.api.getAllCharacters();
    }
    return this.getLocalData().characters;
  }

  async getCharacter(id: number): Promise<Character> {
    if (this.isElectron) {
      return this.api.getCharacter(id);
    }
    const data = this.getLocalData();
    const char = data.characters.find(c => c.id === id);
    if (!char) throw new Error('Character not found');
    return char;
  }

  async getFullCharacter(id: number): Promise<FullCharacter> {
    if (this.isElectron) {
      const [character, abilities, disciplines, backgrounds, meritsFlaws] = await Promise.all([
        this.api.getCharacter(id),
        this.api.getAbilities(id),
        this.api.getDisciplines(id),
        this.api.getBackgrounds(id),
        this.api.getMeritsFlaws(id)
      ]);

      return {
        ...character,
        abilities,
        disciplines,
        backgrounds,
        meritsFlaws
      };
    }

    const data = this.getLocalData();
    const char = data.characters.find(c => c.id === id);
    if (!char) throw new Error('Character not found');
    return char;
  }

  async createCharacter(character: Character): Promise<number> {
    if (this.isElectron) {
      const id = await this.api.createCharacter(character);
      const defaultAbilities = this.createDefaultAbilities();
      await this.api.saveAbilities(id, defaultAbilities);
      return id;
    }

    const data = this.getLocalData();
    const id = this.getNextId();
    const fullChar: FullCharacter = {
      ...character,
      id,
      abilities: this.createDefaultAbilities(),
      disciplines: [],
      backgrounds: [],
      meritsFlaws: [],
      created_at: new Date().toISOString()
    };
    data.characters.push(fullChar);
    this.saveLocalData(data);
    return id;
  }

  async updateCharacter(id: number, character: Character): Promise<void> {
    if (this.isElectron) {
      return this.api.updateCharacter(id, character);
    }

    const data = this.getLocalData();
    const index = data.characters.findIndex(c => c.id === id);
    if (index !== -1) {
      data.characters[index] = { ...data.characters[index], ...character };
      this.saveLocalData(data);
    }
  }

  async deleteCharacter(id: number): Promise<void> {
    if (this.isElectron) {
      return this.api.deleteCharacter(id);
    }

    const data = this.getLocalData();
    data.characters = data.characters.filter(c => c.id !== id);
    this.saveLocalData(data);
  }

  // Abilities
  async getAbilities(characterId: number): Promise<Ability[]> {
    if (this.isElectron) {
      const abilities = await this.api.getAbilities(characterId);
      if (!abilities || abilities.length === 0) {
        return this.createDefaultAbilities();
      }
      return abilities;
    }

    const data = this.getLocalData();
    const char = data.characters.find(c => c.id === characterId);
    return char?.abilities || this.createDefaultAbilities();
  }

  async saveAbilities(characterId: number, abilities: Ability[]): Promise<void> {
    if (this.isElectron) {
      return this.api.saveAbilities(characterId, abilities);
    }

    const data = this.getLocalData();
    const char = data.characters.find(c => c.id === characterId);
    if (char) {
      char.abilities = abilities;
      this.saveLocalData(data);
    }
  }

  // Disciplines
  async getDisciplines(characterId: number): Promise<Discipline[]> {
    if (this.isElectron) {
      return this.api.getDisciplines(characterId);
    }

    const data = this.getLocalData();
    const char = data.characters.find(c => c.id === characterId);
    return char?.disciplines || [];
  }

  async saveDisciplines(characterId: number, disciplines: Discipline[]): Promise<void> {
    if (this.isElectron) {
      return this.api.saveDisciplines(characterId, disciplines);
    }

    const data = this.getLocalData();
    const char = data.characters.find(c => c.id === characterId);
    if (char) {
      char.disciplines = disciplines;
      this.saveLocalData(data);
    }
  }

  // Backgrounds
  async getBackgrounds(characterId: number): Promise<Background[]> {
    if (this.isElectron) {
      return this.api.getBackgrounds(characterId);
    }

    const data = this.getLocalData();
    const char = data.characters.find(c => c.id === characterId);
    return char?.backgrounds || [];
  }

  async saveBackgrounds(characterId: number, backgrounds: Background[]): Promise<void> {
    if (this.isElectron) {
      return this.api.saveBackgrounds(characterId, backgrounds);
    }

    const data = this.getLocalData();
    const char = data.characters.find(c => c.id === characterId);
    if (char) {
      char.backgrounds = backgrounds;
      this.saveLocalData(data);
    }
  }

  // Merits & Flaws
  async getMeritsFlaws(characterId: number): Promise<MeritFlaw[]> {
    if (this.isElectron) {
      return this.api.getMeritsFlaws(characterId);
    }

    const data = this.getLocalData();
    const char = data.characters.find(c => c.id === characterId);
    return char?.meritsFlaws || [];
  }

  async saveMeritsFlaws(characterId: number, meritsFlaws: MeritFlaw[]): Promise<void> {
    if (this.isElectron) {
      return this.api.saveMeritsFlaws(characterId, meritsFlaws);
    }

    const data = this.getLocalData();
    const char = data.characters.find(c => c.id === characterId);
    if (char) {
      char.meritsFlaws = meritsFlaws;
      this.saveLocalData(data);
    }
  }

  // Save full character with all related data
  async saveFullCharacter(character: FullCharacter): Promise<void> {
    if (!character.id) {
      throw new Error('Character must have an ID to save');
    }

    if (this.isElectron) {
      await Promise.all([
        this.updateCharacter(character.id, character),
        this.saveAbilities(character.id, character.abilities),
        this.saveDisciplines(character.id, character.disciplines),
        this.saveBackgrounds(character.id, character.backgrounds),
        this.saveMeritsFlaws(character.id, character.meritsFlaws)
      ]);
      return;
    }

    const data = this.getLocalData();
    const index = data.characters.findIndex(c => c.id === character.id);
    if (index !== -1) {
      data.characters[index] = { ...character, updated_at: new Date().toISOString() };
      this.saveLocalData(data);
    }
  }

  private createDefaultAbilities(): Ability[] {
    const abilities: Ability[] = [];

    for (const talent of ALL_ABILITIES.talents) {
      abilities.push({ name: talent, category: 'talent', value: 0 });
    }

    for (const skill of ALL_ABILITIES.skills) {
      abilities.push({ name: skill, category: 'skill', value: 0 });
    }

    for (const knowledge of ALL_ABILITIES.knowledges) {
      abilities.push({ name: knowledge, category: 'knowledge', value: 0 });
    }

    return abilities;
  }
}
