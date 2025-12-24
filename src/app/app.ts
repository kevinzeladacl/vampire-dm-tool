import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Character, FullCharacter, Ability, Discipline } from './models/character.model';
import { DatabaseService } from './services/database.service';
import { CharacterListComponent } from './components/character-list/character-list.component';
import { CharacterFormComponent } from './components/character-form/character-form.component';
import { DicePoolModalComponent } from './components/dice-pool-modal/dice-pool-modal.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    CharacterListComponent,
    CharacterFormComponent,
    DicePoolModalComponent
  ],
  template: `
    <div class="app-container">
      <header class="app-header">
        <div class="logo">
          <span class="logo-icon">🧛</span>
          <div class="logo-text">
            <h1>Vampire DM Tool</h1>
            <span class="subtitle">V20 Edition</span>
          </div>
        </div>
        <button class="add-btn" (click)="showForm = true">
          + Nuevo Personaje
        </button>
      </header>

      <main class="app-main">
        <app-character-list
          [characters]="characters()"
          (select)="onCharacterSelect($event)"
          (rollDice)="openDiceModal($event)"
          (edit)="editCharacter($event)"
          (delete)="deleteCharacter($event)"
          (createNew)="showForm = true"
        />
      </main>

      @if (showForm) {
        <app-character-form
          [editCharacter]="selectedCharacter()"
          (saved)="onCharacterSaved($event)"
          (cancelled)="closeForm()"
        />
      }

      @if (showDiceModal && diceModalCharacter()) {
        <app-dice-pool-modal
          [character]="diceModalCharacter()!"
          [abilities]="diceModalAbilities()"
          [characterDisciplines]="diceModalDisciplines()"
          (closeModal)="closeDiceModal()"
        />
      }
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      background: linear-gradient(180deg, #0f0f1a 0%, #1a1a2e 100%);
    }

    .app-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 32px;
      background: rgba(0, 0, 0, 0.3);
      border-bottom: 1px solid #2d3748;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .logo-icon {
      font-size: 2.5rem;
    }

    .logo-text h1 {
      margin: 0;
      color: #c4a77d;
      font-size: 1.5rem;
      font-weight: 700;
    }

    .subtitle {
      color: #666;
      font-size: 0.85rem;
    }

    .add-btn {
      padding: 12px 24px;
      background: linear-gradient(135deg, #8b0000, #4a0000);
      border: none;
      color: #fff;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .add-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 15px rgba(139, 0, 0, 0.4);
    }

    .app-main {
      padding: 0;
    }
  `]
})
export class App implements OnInit {
  characters = signal<Character[]>([]);
  selectedCharacter = signal<FullCharacter | null>(null);
  diceModalCharacter = signal<Character | null>(null);
  diceModalAbilities = signal<Ability[]>([]);
  diceModalDisciplines = signal<Discipline[]>([]);

  showForm = false;
  showDiceModal = false;

  constructor(private db: DatabaseService) {}

  async ngOnInit(): Promise<void> {
    await this.loadCharacters();
  }

  async loadCharacters(): Promise<void> {
    try {
      const chars = await this.db.getAllCharacters();
      this.characters.set(chars);
    } catch (error) {
      console.error('Error loading characters:', error);
    }
  }

  async onCharacterSelect(character: Character): Promise<void> {
    await this.editCharacter(character);
  }

  async editCharacter(character: Character): Promise<void> {
    if (!character.id) return;

    try {
      const fullChar = await this.db.getFullCharacter(character.id);
      this.selectedCharacter.set(fullChar);
      this.showForm = true;
    } catch (error) {
      console.error('Error loading character:', error);
    }
  }

  async openDiceModal(character: Character): Promise<void> {
    if (!character.id) return;

    try {
      const [abilities, disciplines] = await Promise.all([
        this.db.getAbilities(character.id),
        this.db.getDisciplines(character.id)
      ]);
      this.diceModalCharacter.set(character);
      this.diceModalAbilities.set(abilities);
      this.diceModalDisciplines.set(disciplines);
      this.showDiceModal = true;
    } catch (error) {
      console.error('Error loading character data:', error);
    }
  }

  closeDiceModal(): void {
    this.showDiceModal = false;
    this.diceModalCharacter.set(null);
    this.diceModalAbilities.set([]);
    this.diceModalDisciplines.set([]);
  }

  async deleteCharacter(character: Character): Promise<void> {
    if (!character.id) return;

    const confirmed = confirm(`¿Estás seguro de que quieres eliminar a ${character.name}?`);
    if (!confirmed) return;

    try {
      await this.db.deleteCharacter(character.id);
      await this.loadCharacters();
    } catch (error) {
      console.error('Error deleting character:', error);
    }
  }

  async onCharacterSaved(character: FullCharacter): Promise<void> {
    try {
      if (character.id) {
        await this.db.saveFullCharacter(character);
      } else {
        const id = await this.db.createCharacter(character);
        character.id = id;
        await this.db.saveAbilities(id, character.abilities);
        await this.db.saveDisciplines(id, character.disciplines);
        await this.db.saveBackgrounds(id, character.backgrounds);
        await this.db.saveMeritsFlaws(id, character.meritsFlaws);
      }

      await this.loadCharacters();
      this.closeForm();
    } catch (error) {
      console.error('Error saving character:', error);
    }
  }

  closeForm(): void {
    this.showForm = false;
    this.selectedCharacter.set(null);
  }
}
