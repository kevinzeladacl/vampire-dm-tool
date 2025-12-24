import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  Character,
  FullCharacter,
  Ability,
  Discipline,
  Background,
  MeritFlaw,
  createEmptyCharacter
} from '../../models/character.model';
import {
  CLANS,
  ARCHETYPES,
  DISCIPLINES,
  BACKGROUNDS,
  ATTRIBUTES,
  ALL_ABILITIES
} from '../../constants/v20-data';
import { AttributeDotsComponent } from '../attribute-dots/attribute-dots.component';

@Component({
  selector: 'app-character-form',
  standalone: true,
  imports: [CommonModule, FormsModule, AttributeDotsComponent],
  template: `
    <div class="form-overlay" (click)="cancel()">
      <div class="form-container" (click)="$event.stopPropagation()">
        <div class="form-header">
          <h2>{{ isEdit ? 'Editar Personaje' : 'Nuevo Personaje' }}</h2>
          <button class="close-btn" (click)="cancel()">✕</button>
        </div>

        <div class="form-body">
          <!-- Tab Navigation -->
          <div class="tabs">
            <button
              class="tab"
              [class.active]="activeTab === 'basic'"
              (click)="activeTab = 'basic'"
            >Básico</button>
            <button
              class="tab"
              [class.active]="activeTab === 'attributes'"
              (click)="activeTab = 'attributes'"
            >Atributos</button>
            <button
              class="tab"
              [class.active]="activeTab === 'abilities'"
              (click)="activeTab = 'abilities'"
            >Habilidades</button>
            <button
              class="tab"
              [class.active]="activeTab === 'powers'"
              (click)="activeTab = 'powers'"
            >Poderes</button>
            <button
              class="tab"
              [class.active]="activeTab === 'other'"
              (click)="activeTab = 'other'"
            >Otros</button>
          </div>

          <!-- Basic Info Tab -->
          @if (activeTab === 'basic') {
            <div class="tab-content">
              <div class="form-grid">
                <div class="form-group">
                  <label>Nombre</label>
                  <input type="text" [(ngModel)]="character.name" placeholder="Nombre del personaje">
                </div>
                <div class="form-group">
                  <label>Jugador</label>
                  <input type="text" [(ngModel)]="character.player" placeholder="Nombre del jugador">
                </div>
                <div class="form-group">
                  <label>Crónica</label>
                  <input type="text" [(ngModel)]="character.chronicle" placeholder="Nombre de la crónica">
                </div>
                <div class="form-group">
                  <label>Clan</label>
                  <select [(ngModel)]="character.clan">
                    @for (clan of clans; track clan) {
                      <option [value]="clan">{{ clan }}</option>
                    }
                  </select>
                </div>
                <div class="form-group">
                  <label>Generación</label>
                  <input type="number" [(ngModel)]="character.generation" min="4" max="15">
                </div>
                <div class="form-group">
                  <label>Concepto</label>
                  <input type="text" [(ngModel)]="character.concept" placeholder="Concepto del personaje">
                </div>
                <div class="form-group">
                  <label>Naturaleza</label>
                  <select [(ngModel)]="character.nature">
                    <option value="">-- Seleccionar --</option>
                    @for (arch of archetypes; track arch) {
                      <option [value]="arch">{{ arch }}</option>
                    }
                  </select>
                </div>
                <div class="form-group">
                  <label>Conducta</label>
                  <select [(ngModel)]="character.demeanor">
                    <option value="">-- Seleccionar --</option>
                    @for (arch of archetypes; track arch) {
                      <option [value]="arch">{{ arch }}</option>
                    }
                  </select>
                </div>
              </div>
            </div>
          }

          <!-- Attributes Tab -->
          @if (activeTab === 'attributes') {
            <div class="tab-content">
              <div class="attributes-grid">
                <div class="attribute-section">
                  <h3>Físicos</h3>
                  @for (attr of physicalAttrs; track attr.key) {
                    <app-attribute-dots
                      [label]="attr.label"
                      [value]="getAttrValue(attr.key)"
                      [min]="1"
                      [max]="5"
                      (valueChange)="setAttrValue(attr.key, $event)"
                    />
                  }
                </div>
                <div class="attribute-section">
                  <h3>Sociales</h3>
                  @for (attr of socialAttrs; track attr.key) {
                    <app-attribute-dots
                      [label]="attr.label"
                      [value]="getAttrValue(attr.key)"
                      [min]="1"
                      [max]="5"
                      (valueChange)="setAttrValue(attr.key, $event)"
                    />
                  }
                </div>
                <div class="attribute-section">
                  <h3>Mentales</h3>
                  @for (attr of mentalAttrs; track attr.key) {
                    <app-attribute-dots
                      [label]="attr.label"
                      [value]="getAttrValue(attr.key)"
                      [min]="1"
                      [max]="5"
                      (valueChange)="setAttrValue(attr.key, $event)"
                    />
                  }
                </div>
              </div>

              <div class="virtues-section">
                <h3>Virtudes</h3>
                <div class="virtues-grid">
                  <app-attribute-dots
                    label="Conciencia"
                    [value]="character.conscience"
                    [min]="1"
                    [max]="5"
                    (valueChange)="character.conscience = $event"
                  />
                  <app-attribute-dots
                    label="Autocontrol"
                    [value]="character.selfcontrol"
                    [min]="1"
                    [max]="5"
                    (valueChange)="character.selfcontrol = $event"
                  />
                  <app-attribute-dots
                    label="Coraje"
                    [value]="character.courage"
                    [min]="1"
                    [max]="5"
                    (valueChange)="character.courage = $event"
                  />
                </div>
              </div>

              <div class="other-stats">
                <div class="stat-row">
                  <span class="stat-label">Humanidad</span>
                  <app-attribute-dots
                    [value]="character.humanity"
                    [min]="0"
                    [max]="10"
                    (valueChange)="character.humanity = $event"
                  />
                </div>
                <div class="stat-row">
                  <span class="stat-label">Fuerza de Voluntad</span>
                  <app-attribute-dots
                    [value]="character.willpower"
                    [min]="1"
                    [max]="10"
                    (valueChange)="character.willpower = $event"
                  />
                </div>
                <div class="stat-row">
                  <span class="stat-label">Reserva de Sangre</span>
                  <input
                    type="number"
                    [(ngModel)]="character.blood_pool"
                    min="1"
                    max="50"
                    class="number-input"
                  >
                </div>
              </div>
            </div>
          }

          <!-- Abilities Tab -->
          @if (activeTab === 'abilities') {
            <div class="tab-content">
              <div class="abilities-grid">
                <div class="ability-section">
                  <h3>Talentos</h3>
                  @for (ability of talents; track ability.name) {
                    <app-attribute-dots
                      [label]="ability.name"
                      [value]="ability.value"
                      [min]="0"
                      [max]="5"
                      (valueChange)="ability.value = $event"
                    />
                  }
                </div>
                <div class="ability-section">
                  <h3>Técnicas</h3>
                  @for (ability of skills; track ability.name) {
                    <app-attribute-dots
                      [label]="ability.name"
                      [value]="ability.value"
                      [min]="0"
                      [max]="5"
                      (valueChange)="ability.value = $event"
                    />
                  }
                </div>
                <div class="ability-section">
                  <h3>Conocimientos</h3>
                  @for (ability of knowledges; track ability.name) {
                    <app-attribute-dots
                      [label]="ability.name"
                      [value]="ability.value"
                      [min]="0"
                      [max]="5"
                      (valueChange)="ability.value = $event"
                    />
                  }
                </div>
              </div>
            </div>
          }

          <!-- Powers Tab -->
          @if (activeTab === 'powers') {
            <div class="tab-content">
              <div class="powers-grid">
                <div class="power-section">
                  <h3>Disciplinas</h3>
                  @for (disc of disciplines; track $index) {
                    <div class="power-row">
                      <select [(ngModel)]="disc.name">
                        <option value="">-- Seleccionar --</option>
                        @for (d of disciplinesList; track d) {
                          <option [value]="d">{{ d }}</option>
                        }
                      </select>
                      <app-attribute-dots
                        [value]="disc.value"
                        [min]="0"
                        [max]="5"
                        (valueChange)="disc.value = $event"
                      />
                      <button class="remove-btn" (click)="removeDiscipline($index)">✕</button>
                    </div>
                  }
                  <button class="add-btn" (click)="addDiscipline()">+ Agregar Disciplina</button>
                </div>

                <div class="power-section">
                  <h3>Trasfondos</h3>
                  @for (bg of backgrounds; track $index) {
                    <div class="power-row">
                      <select [(ngModel)]="bg.name">
                        <option value="">-- Seleccionar --</option>
                        @for (b of backgroundsList; track b) {
                          <option [value]="b">{{ b }}</option>
                        }
                      </select>
                      <app-attribute-dots
                        [value]="bg.value"
                        [min]="0"
                        [max]="5"
                        (valueChange)="bg.value = $event"
                      />
                      <button class="remove-btn" (click)="removeBackground($index)">✕</button>
                    </div>
                  }
                  <button class="add-btn" (click)="addBackground()">+ Agregar Trasfondo</button>
                </div>
              </div>
            </div>
          }

          <!-- Other Tab -->
          @if (activeTab === 'other') {
            <div class="tab-content">
              <div class="merits-flaws-section">
                <h3>Méritos y Defectos</h3>
                @for (mf of meritsFlaws; track $index) {
                  <div class="merit-flaw-row">
                    <select [(ngModel)]="mf.type">
                      <option value="merit">Mérito</option>
                      <option value="flaw">Defecto</option>
                    </select>
                    <input
                      type="text"
                      [(ngModel)]="mf.name"
                      placeholder="Nombre"
                    >
                    <input
                      type="number"
                      [(ngModel)]="mf.cost"
                      [class.positive]="mf.type === 'merit'"
                      [class.negative]="mf.type === 'flaw'"
                      class="cost-input"
                    >
                    <button class="remove-btn" (click)="removeMeritFlaw($index)">✕</button>
                  </div>
                }
                <button class="add-btn" (click)="addMeritFlaw()">+ Agregar Mérito/Defecto</button>
              </div>

              <div class="experience-section">
                <h3>Experiencia</h3>
                <div class="exp-row">
                  <div class="form-group">
                    <label>Total</label>
                    <input type="number" [(ngModel)]="character.experience_total" min="0">
                  </div>
                  <div class="form-group">
                    <label>Gastada</label>
                    <input type="number" [(ngModel)]="character.experience_spent" min="0">
                  </div>
                  <div class="form-group">
                    <label>Disponible</label>
                    <span class="exp-available">{{ character.experience_total - character.experience_spent }}</span>
                  </div>
                </div>
              </div>

              <div class="notes-section">
                <h3>Notas</h3>
                <textarea
                  [(ngModel)]="character.notes"
                  placeholder="Historia, notas, equipo..."
                  rows="6"
                ></textarea>
              </div>
            </div>
          }
        </div>

        <div class="form-footer">
          <button class="btn-cancel" (click)="cancel()">Cancelar</button>
          <button class="btn-save" (click)="save()">
            {{ isEdit ? 'Guardar Cambios' : 'Crear Personaje' }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .form-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.85);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 20px;
    }

    .form-container {
      background: linear-gradient(145deg, #1a1a2e 0%, #0f0f1a 100%);
      border: 1px solid #8b0000;
      border-radius: 16px;
      width: 100%;
      max-width: 900px;
      max-height: 90vh;
      display: flex;
      flex-direction: column;
    }

    .form-header {
      padding: 20px 24px;
      border-bottom: 1px solid #2d3748;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .form-header h2 {
      margin: 0;
      color: #c4a77d;
    }

    .close-btn {
      background: none;
      border: none;
      color: #666;
      font-size: 1.5rem;
      cursor: pointer;
    }

    .close-btn:hover {
      color: #8b0000;
    }

    .form-body {
      flex: 1;
      overflow-y: auto;
      padding: 0;
    }

    .tabs {
      display: flex;
      border-bottom: 1px solid #2d3748;
      padding: 0 24px;
      background: rgba(0, 0, 0, 0.2);
    }

    .tab {
      padding: 16px 20px;
      background: none;
      border: none;
      color: #888;
      cursor: pointer;
      font-size: 0.95rem;
      border-bottom: 2px solid transparent;
      margin-bottom: -1px;
      transition: all 0.2s;
    }

    .tab:hover {
      color: #c4a77d;
    }

    .tab.active {
      color: #c4a77d;
      border-bottom-color: #8b0000;
    }

    .tab-content {
      padding: 24px;
    }

    .form-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .form-group label {
      color: #888;
      font-size: 0.85rem;
      text-transform: uppercase;
    }

    .form-group input,
    .form-group select {
      padding: 12px;
      background: #0f0f1a;
      border: 1px solid #2d3748;
      border-radius: 8px;
      color: #e2e8f0;
      font-size: 1rem;
    }

    .form-group input:focus,
    .form-group select:focus {
      outline: none;
      border-color: #8b0000;
    }

    .attributes-grid, .abilities-grid, .powers-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }

    .attribute-section h3, .ability-section h3, .power-section h3 {
      color: #c4a77d;
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin: 0 0 16px 0;
      padding-bottom: 8px;
      border-bottom: 1px solid #2d3748;
    }

    .virtues-section {
      margin-top: 32px;
      padding-top: 24px;
      border-top: 1px solid #2d3748;
    }

    .virtues-section h3 {
      color: #c4a77d;
      font-size: 0.9rem;
      text-transform: uppercase;
      margin-bottom: 16px;
    }

    .virtues-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
    }

    .other-stats {
      margin-top: 24px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .stat-row {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .stat-label {
      color: #c4a77d;
      min-width: 160px;
    }

    .number-input {
      width: 80px;
      padding: 8px 12px;
      background: #0f0f1a;
      border: 1px solid #2d3748;
      border-radius: 8px;
      color: #e2e8f0;
      font-size: 1rem;
    }

    .power-row {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 12px;
    }

    .power-row select {
      flex: 1;
      padding: 10px;
      background: #0f0f1a;
      border: 1px solid #2d3748;
      border-radius: 8px;
      color: #e2e8f0;
    }

    .remove-btn {
      background: rgba(220, 53, 69, 0.2);
      border: none;
      color: #dc3545;
      width: 32px;
      height: 32px;
      border-radius: 6px;
      cursor: pointer;
    }

    .remove-btn:hover {
      background: rgba(220, 53, 69, 0.4);
    }

    .add-btn {
      background: rgba(139, 0, 0, 0.2);
      border: 1px dashed #8b0000;
      color: #c4a77d;
      padding: 10px 16px;
      border-radius: 8px;
      cursor: pointer;
      width: 100%;
      margin-top: 8px;
    }

    .add-btn:hover {
      background: rgba(139, 0, 0, 0.3);
    }

    .merits-flaws-section, .experience-section, .notes-section {
      margin-bottom: 24px;
    }

    .merits-flaws-section h3, .experience-section h3, .notes-section h3 {
      color: #c4a77d;
      font-size: 0.9rem;
      text-transform: uppercase;
      margin-bottom: 16px;
    }

    .merit-flaw-row {
      display: flex;
      gap: 12px;
      margin-bottom: 12px;
    }

    .merit-flaw-row select {
      width: 120px;
      padding: 10px;
      background: #0f0f1a;
      border: 1px solid #2d3748;
      border-radius: 8px;
      color: #e2e8f0;
    }

    .merit-flaw-row input[type="text"] {
      flex: 1;
      padding: 10px;
      background: #0f0f1a;
      border: 1px solid #2d3748;
      border-radius: 8px;
      color: #e2e8f0;
    }

    .cost-input {
      width: 60px;
      padding: 10px;
      background: #0f0f1a;
      border: 1px solid #2d3748;
      border-radius: 8px;
      color: #e2e8f0;
      text-align: center;
    }

    .cost-input.positive {
      border-color: #28a745;
    }

    .cost-input.negative {
      border-color: #dc3545;
    }

    .exp-row {
      display: flex;
      gap: 24px;
      align-items: flex-end;
    }

    .exp-available {
      font-size: 1.5rem;
      font-weight: bold;
      color: #c4a77d;
      padding: 8px 16px;
      background: rgba(139, 0, 0, 0.2);
      border-radius: 8px;
    }

    .notes-section textarea {
      width: 100%;
      padding: 16px;
      background: #0f0f1a;
      border: 1px solid #2d3748;
      border-radius: 8px;
      color: #e2e8f0;
      font-size: 1rem;
      resize: vertical;
    }

    .form-footer {
      padding: 20px 24px;
      border-top: 1px solid #2d3748;
      display: flex;
      justify-content: flex-end;
      gap: 12px;
    }

    .btn-cancel {
      padding: 12px 24px;
      background: transparent;
      border: 1px solid #2d3748;
      color: #888;
      border-radius: 8px;
      cursor: pointer;
      font-size: 1rem;
    }

    .btn-cancel:hover {
      border-color: #666;
      color: #e2e8f0;
    }

    .btn-save {
      padding: 12px 24px;
      background: linear-gradient(135deg, #8b0000, #4a0000);
      border: none;
      color: #fff;
      border-radius: 8px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 600;
    }

    .btn-save:hover {
      background: linear-gradient(135deg, #a00000, #5a0000);
    }

    @media (max-width: 768px) {
      .attributes-grid, .abilities-grid, .powers-grid {
        grid-template-columns: 1fr;
      }

      .virtues-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class CharacterFormComponent implements OnInit {
  @Input() editCharacter: FullCharacter | null = null;
  @Output() saved = new EventEmitter<FullCharacter>();
  @Output() cancelled = new EventEmitter<void>();

  character: Character = createEmptyCharacter();
  abilities: Ability[] = [];
  disciplines: Discipline[] = [];
  backgrounds: Background[] = [];
  meritsFlaws: MeritFlaw[] = [];

  activeTab: 'basic' | 'attributes' | 'abilities' | 'powers' | 'other' = 'basic';

  // Constants
  clans = CLANS;
  archetypes = ARCHETYPES;
  disciplinesList = DISCIPLINES;
  backgroundsList = BACKGROUNDS;
  physicalAttrs = ATTRIBUTES.physical;
  socialAttrs = ATTRIBUTES.social;
  mentalAttrs = ATTRIBUTES.mental;

  get isEdit(): boolean {
    return !!this.editCharacter?.id;
  }

  get talents(): Ability[] {
    return this.abilities.filter(a => a.category === 'talent');
  }

  get skills(): Ability[] {
    return this.abilities.filter(a => a.category === 'skill');
  }

  get knowledges(): Ability[] {
    return this.abilities.filter(a => a.category === 'knowledge');
  }

  ngOnInit(): void {
    if (this.editCharacter) {
      this.character = { ...this.editCharacter };
      this.abilities = [...(this.editCharacter.abilities || [])];
      this.disciplines = [...(this.editCharacter.disciplines || [])];
      this.backgrounds = [...(this.editCharacter.backgrounds || [])];
      this.meritsFlaws = [...(this.editCharacter.meritsFlaws || [])];
    } else {
      this.initializeAbilities();
    }

    // Ensure at least one entry for disciplines and backgrounds
    if (this.disciplines.length === 0) {
      this.addDiscipline();
    }
    if (this.backgrounds.length === 0) {
      this.addBackground();
    }
  }

  initializeAbilities(): void {
    this.abilities = [];

    for (const talent of ALL_ABILITIES.talents) {
      this.abilities.push({ name: talent, category: 'talent', value: 0 });
    }

    for (const skill of ALL_ABILITIES.skills) {
      this.abilities.push({ name: skill, category: 'skill', value: 0 });
    }

    for (const knowledge of ALL_ABILITIES.knowledges) {
      this.abilities.push({ name: knowledge, category: 'knowledge', value: 0 });
    }
  }

  getAttrValue(key: string): number {
    return (this.character as any)[key] || 1;
  }

  setAttrValue(key: string, value: number): void {
    (this.character as any)[key] = value;
  }

  addDiscipline(): void {
    this.disciplines.push({ name: '', value: 0 });
  }

  removeDiscipline(index: number): void {
    this.disciplines.splice(index, 1);
  }

  addBackground(): void {
    this.backgrounds.push({ name: '', value: 0 });
  }

  removeBackground(index: number): void {
    this.backgrounds.splice(index, 1);
  }

  addMeritFlaw(): void {
    this.meritsFlaws.push({ name: '', type: 'merit', cost: 1 });
  }

  removeMeritFlaw(index: number): void {
    this.meritsFlaws.splice(index, 1);
  }

  save(): void {
    const fullCharacter: FullCharacter = {
      ...this.character,
      abilities: this.abilities,
      disciplines: this.disciplines.filter(d => d.name),
      backgrounds: this.backgrounds.filter(b => b.name),
      meritsFlaws: this.meritsFlaws.filter(mf => mf.name)
    };

    this.saved.emit(fullCharacter);
  }

  cancel(): void {
    this.cancelled.emit();
  }
}
