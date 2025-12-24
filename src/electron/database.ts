import BetterSqlite3 from 'better-sqlite3';
import { app } from 'electron';
import * as path from 'path';
import * as fs from 'fs';

export class Database {
  private db: BetterSqlite3.Database;

  constructor() {
    const userDataPath = app.getPath('userData');
    const dbPath = path.join(userDataPath, 'vampire-characters.db');

    // Ensure directory exists
    if (!fs.existsSync(userDataPath)) {
      fs.mkdirSync(userDataPath, { recursive: true });
    }

    this.db = new BetterSqlite3(dbPath);
    this.db.pragma('journal_mode = WAL');
    this.db.pragma('foreign_keys = ON');
    this.initializeSchema();
  }

  private initializeSchema(): void {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS characters (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        player TEXT,
        chronicle TEXT,
        clan TEXT,
        generation INTEGER DEFAULT 13,
        concept TEXT,
        nature TEXT,
        demeanor TEXT,
        -- Atributos físicos
        strength INTEGER DEFAULT 1,
        dexterity INTEGER DEFAULT 1,
        stamina INTEGER DEFAULT 1,
        -- Atributos sociales
        charisma INTEGER DEFAULT 1,
        manipulation INTEGER DEFAULT 1,
        appearance INTEGER DEFAULT 1,
        -- Atributos mentales
        perception INTEGER DEFAULT 1,
        intelligence INTEGER DEFAULT 1,
        wits INTEGER DEFAULT 1,
        -- Virtudes
        conscience INTEGER DEFAULT 1,
        selfcontrol INTEGER DEFAULT 1,
        courage INTEGER DEFAULT 1,
        -- Otros
        humanity INTEGER DEFAULT 7,
        willpower INTEGER DEFAULT 1,
        blood_pool INTEGER DEFAULT 10,
        experience_total INTEGER DEFAULT 0,
        experience_spent INTEGER DEFAULT 0,
        notes TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS abilities (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        character_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        value INTEGER DEFAULT 0,
        specialty TEXT,
        FOREIGN KEY (character_id) REFERENCES characters(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS disciplines (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        character_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        value INTEGER DEFAULT 0,
        FOREIGN KEY (character_id) REFERENCES characters(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS backgrounds (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        character_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        value INTEGER DEFAULT 0,
        details TEXT,
        FOREIGN KEY (character_id) REFERENCES characters(id) ON DELETE CASCADE
      );

      CREATE TABLE IF NOT EXISTS merits_flaws (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        character_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        type TEXT NOT NULL,
        cost INTEGER DEFAULT 0,
        description TEXT,
        FOREIGN KEY (character_id) REFERENCES characters(id) ON DELETE CASCADE
      );

      CREATE INDEX IF NOT EXISTS idx_abilities_character ON abilities(character_id);
      CREATE INDEX IF NOT EXISTS idx_disciplines_character ON disciplines(character_id);
      CREATE INDEX IF NOT EXISTS idx_backgrounds_character ON backgrounds(character_id);
      CREATE INDEX IF NOT EXISTS idx_merits_flaws_character ON merits_flaws(character_id);
    `);
  }

  // Character CRUD
  getAllCharacters(): any[] {
    return this.db.prepare('SELECT * FROM characters ORDER BY name').all();
  }

  getCharacter(id: number): any {
    return this.db.prepare('SELECT * FROM characters WHERE id = ?').get(id);
  }

  createCharacter(character: any): number {
    const stmt = this.db.prepare(`
      INSERT INTO characters (
        name, player, chronicle, clan, generation, concept, nature, demeanor,
        strength, dexterity, stamina,
        charisma, manipulation, appearance,
        perception, intelligence, wits,
        conscience, selfcontrol, courage,
        humanity, willpower, blood_pool,
        experience_total, experience_spent, notes
      ) VALUES (
        @name, @player, @chronicle, @clan, @generation, @concept, @nature, @demeanor,
        @strength, @dexterity, @stamina,
        @charisma, @manipulation, @appearance,
        @perception, @intelligence, @wits,
        @conscience, @selfcontrol, @courage,
        @humanity, @willpower, @blood_pool,
        @experience_total, @experience_spent, @notes
      )
    `);

    const result = stmt.run({
      name: character.name || 'Nuevo Vampiro',
      player: character.player || '',
      chronicle: character.chronicle || '',
      clan: character.clan || 'Caitiff',
      generation: character.generation || 13,
      concept: character.concept || '',
      nature: character.nature || '',
      demeanor: character.demeanor || '',
      strength: character.strength || 1,
      dexterity: character.dexterity || 1,
      stamina: character.stamina || 1,
      charisma: character.charisma || 1,
      manipulation: character.manipulation || 1,
      appearance: character.appearance || 1,
      perception: character.perception || 1,
      intelligence: character.intelligence || 1,
      wits: character.wits || 1,
      conscience: character.conscience || 1,
      selfcontrol: character.selfcontrol || 1,
      courage: character.courage || 1,
      humanity: character.humanity || 7,
      willpower: character.willpower || 1,
      blood_pool: character.blood_pool || 10,
      experience_total: character.experience_total || 0,
      experience_spent: character.experience_spent || 0,
      notes: character.notes || ''
    });

    return result.lastInsertRowid as number;
  }

  updateCharacter(id: number, character: any): void {
    const stmt = this.db.prepare(`
      UPDATE characters SET
        name = @name, player = @player, chronicle = @chronicle,
        clan = @clan, generation = @generation, concept = @concept,
        nature = @nature, demeanor = @demeanor,
        strength = @strength, dexterity = @dexterity, stamina = @stamina,
        charisma = @charisma, manipulation = @manipulation, appearance = @appearance,
        perception = @perception, intelligence = @intelligence, wits = @wits,
        conscience = @conscience, selfcontrol = @selfcontrol, courage = @courage,
        humanity = @humanity, willpower = @willpower, blood_pool = @blood_pool,
        experience_total = @experience_total, experience_spent = @experience_spent,
        notes = @notes, updated_at = CURRENT_TIMESTAMP
      WHERE id = @id
    `);

    stmt.run({ ...character, id });
  }

  deleteCharacter(id: number): void {
    this.db.prepare('DELETE FROM characters WHERE id = ?').run(id);
  }

  // Abilities
  getAbilities(characterId: number): any[] {
    return this.db.prepare('SELECT * FROM abilities WHERE character_id = ? ORDER BY category, name').all(characterId);
  }

  saveAbilities(characterId: number, abilities: any[]): void {
    const deleteStmt = this.db.prepare('DELETE FROM abilities WHERE character_id = ?');
    const insertStmt = this.db.prepare(`
      INSERT INTO abilities (character_id, name, category, value, specialty)
      VALUES (@character_id, @name, @category, @value, @specialty)
    `);

    const transaction = this.db.transaction(() => {
      deleteStmt.run(characterId);
      for (const ability of abilities) {
        insertStmt.run({
          character_id: characterId,
          name: ability.name,
          category: ability.category,
          value: ability.value || 0,
          specialty: ability.specialty || null
        });
      }
    });

    transaction();
  }

  // Disciplines
  getDisciplines(characterId: number): any[] {
    return this.db.prepare('SELECT * FROM disciplines WHERE character_id = ? ORDER BY name').all(characterId);
  }

  saveDisciplines(characterId: number, disciplines: any[]): void {
    const deleteStmt = this.db.prepare('DELETE FROM disciplines WHERE character_id = ?');
    const insertStmt = this.db.prepare(`
      INSERT INTO disciplines (character_id, name, value)
      VALUES (@character_id, @name, @value)
    `);

    const transaction = this.db.transaction(() => {
      deleteStmt.run(characterId);
      for (const discipline of disciplines) {
        if (discipline.name && discipline.value > 0) {
          insertStmt.run({
            character_id: characterId,
            name: discipline.name,
            value: discipline.value
          });
        }
      }
    });

    transaction();
  }

  // Backgrounds
  getBackgrounds(characterId: number): any[] {
    return this.db.prepare('SELECT * FROM backgrounds WHERE character_id = ? ORDER BY name').all(characterId);
  }

  saveBackgrounds(characterId: number, backgrounds: any[]): void {
    const deleteStmt = this.db.prepare('DELETE FROM backgrounds WHERE character_id = ?');
    const insertStmt = this.db.prepare(`
      INSERT INTO backgrounds (character_id, name, value, details)
      VALUES (@character_id, @name, @value, @details)
    `);

    const transaction = this.db.transaction(() => {
      deleteStmt.run(characterId);
      for (const background of backgrounds) {
        if (background.name && background.value > 0) {
          insertStmt.run({
            character_id: characterId,
            name: background.name,
            value: background.value,
            details: background.details || null
          });
        }
      }
    });

    transaction();
  }

  // Merits & Flaws
  getMeritsFlaws(characterId: number): any[] {
    return this.db.prepare('SELECT * FROM merits_flaws WHERE character_id = ? ORDER BY type, name').all(characterId);
  }

  saveMeritsFlaws(characterId: number, meritsFlaws: any[]): void {
    const deleteStmt = this.db.prepare('DELETE FROM merits_flaws WHERE character_id = ?');
    const insertStmt = this.db.prepare(`
      INSERT INTO merits_flaws (character_id, name, type, cost, description)
      VALUES (@character_id, @name, @type, @cost, @description)
    `);

    const transaction = this.db.transaction(() => {
      deleteStmt.run(characterId);
      for (const mf of meritsFlaws) {
        if (mf.name) {
          insertStmt.run({
            character_id: characterId,
            name: mf.name,
            type: mf.type,
            cost: mf.cost || 0,
            description: mf.description || null
          });
        }
      }
    });

    transaction();
  }
}
