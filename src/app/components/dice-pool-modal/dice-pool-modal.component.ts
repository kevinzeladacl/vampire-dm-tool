import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Character, Ability, Discipline, AttributeKey } from '../../models/character.model';
import { ALL_ATTRIBUTES, ALL_ABILITIES, DISCIPLINES } from '../../constants/v20-data';

interface RollDescription {
  name: string;
  attribute: string;
  ability: string | null;
  description: string;
  example: string;
  category: 'combat' | 'social' | 'mental' | 'other';
}

interface DisciplineRoll {
  discipline: string;
  name: string;
  level: number;
  attribute: string;
  ability: string | null;
  description: string;
}

const ROLL_DESCRIPTIONS: RollDescription[] = [
  // Combate
  { name: 'Iniciativa', attribute: 'dexterity', ability: 'Alerta', description: 'Determina quién actúa primero en combate.', example: 'Al inicio de cada turno de combate.', category: 'combat' },
  { name: 'Ataque Cuerpo a Cuerpo', attribute: 'dexterity', ability: 'Pelea', description: 'Golpear con puños, patadas o garras.', example: 'Puñetazo, patada, mordisco.', category: 'combat' },
  { name: 'Ataque con Arma C.C.', attribute: 'dexterity', ability: 'Armas C.C.', description: 'Atacar con armas de cuerpo a cuerpo.', example: 'Espada, cuchillo, estaca.', category: 'combat' },
  { name: 'Disparo', attribute: 'dexterity', ability: 'Armas de Fuego', description: 'Disparar armas de fuego.', example: 'Pistola, rifle, escopeta.', category: 'combat' },
  { name: 'Esquivar', attribute: 'dexterity', ability: 'Atletismo', description: 'Evitar ataques físicos.', example: 'Esquivar un golpe o disparo.', category: 'combat' },
  { name: 'Absorber Daño', attribute: 'stamina', ability: null, description: 'Resistir daño físico con Fortaleza.', example: 'Cada éxito reduce 1 nivel de daño.', category: 'combat' },
  { name: 'Presa (Agarrar)', attribute: 'strength', ability: 'Pelea', description: 'Agarrar y mantener sujeto al oponente.', example: 'Inmovilizar para morder.', category: 'combat' },
  // Social
  { name: 'Intimidar', attribute: 'strength', ability: 'Intimidación', description: 'Asustar o amenazar a alguien.', example: 'Hacer que confiese, ahuyentar.', category: 'social' },
  { name: 'Seducir', attribute: 'charisma', ability: 'Subterfugio', description: 'Atraer romántica o sexualmente.', example: 'Conquistar a alguien en un bar.', category: 'social' },
  { name: 'Persuadir', attribute: 'charisma', ability: 'Liderazgo', description: 'Convencer con carisma y lógica.', example: 'Negociar, inspirar seguidores.', category: 'social' },
  { name: 'Mentir', attribute: 'manipulation', ability: 'Subterfugio', description: 'Engañar convincentemente.', example: 'Crear una coartada falsa.', category: 'social' },
  { name: 'Detectar Mentiras', attribute: 'perception', ability: 'Empatía', description: 'Saber si alguien miente.', example: 'Interrogar a un sospechoso.', category: 'social' },
  { name: 'Etiqueta Social', attribute: 'charisma', ability: 'Etiqueta', description: 'Comportarse apropiadamente.', example: 'Evento de la Camarilla.', category: 'social' },
  { name: 'Actuar/Disfrazarse', attribute: 'charisma', ability: 'Interpretación', description: 'Hacerse pasar por otro.', example: 'Infiltrarse con identidad falsa.', category: 'social' },
  // Mental
  { name: 'Percepción', attribute: 'perception', ability: 'Alerta', description: 'Notar detalles, detectar emboscadas.', example: 'Escuchar pasos, ver algo oculto.', category: 'mental' },
  { name: 'Rastrear', attribute: 'perception', ability: 'Supervivencia', description: 'Seguir huellas o rastros.', example: 'Seguir a alguien por el bosque.', category: 'mental' },
  { name: 'Investigar', attribute: 'perception', ability: 'Investigación', description: 'Buscar pistas, examinar escenas.', example: 'Examinar una escena del crimen.', category: 'mental' },
  { name: 'Hackear', attribute: 'intelligence', ability: 'Informática', description: 'Acceder a sistemas informáticos.', example: 'Romper contraseñas, acceder datos.', category: 'mental' },
  { name: 'Ritual Oculto', attribute: 'intelligence', ability: 'Ocultismo', description: 'Realizar rituales mágicos.', example: 'Rituales de Taumaturgia.', category: 'mental' },
  { name: 'Primeros Auxilios', attribute: 'intelligence', ability: 'Medicina', description: 'Tratar heridas y enfermedades.', example: 'Estabilizar a un herido.', category: 'mental' },
  // Otros
  { name: 'Sigilo', attribute: 'dexterity', ability: 'Sigilo', description: 'Moverse sin ser detectado.', example: 'Infiltrarse, seguir a alguien.', category: 'other' },
  { name: 'Conducir', attribute: 'dexterity', ability: 'Conducir', description: 'Maniobras vehiculares.', example: 'Persecución en coche.', category: 'other' },
  { name: 'Trepar/Escalar', attribute: 'dexterity', ability: 'Atletismo', description: 'Subir superficies verticales.', example: 'Escalar un edificio.', category: 'other' },
  { name: 'Nadar', attribute: 'stamina', ability: 'Atletismo', description: 'Moverse en el agua.', example: 'Cruzar un río, escapar nadando.', category: 'other' },
];

const DISCIPLINE_ROLLS: DisciplineRoll[] = [
  // Animalismo
  { discipline: 'Animalismo', name: 'Susurros Salvajes', level: 1, attribute: 'charisma', ability: 'Trato con Animales', description: 'Comunicarse con animales.' },
  { discipline: 'Animalismo', name: 'La Llamada', level: 2, attribute: 'charisma', ability: 'Supervivencia', description: 'Convocar animales cercanos.' },
  { discipline: 'Animalismo', name: 'Domar a la Bestia', level: 3, attribute: 'manipulation', ability: 'Intimidación', description: 'Calmar o provocar frenesí en otros.' },
  { discipline: 'Animalismo', name: 'Comunión Espiritual', level: 4, attribute: 'manipulation', ability: 'Trato con Animales', description: 'Poseer el cuerpo de un animal.' },
  // Auspex
  { discipline: 'Auspex', name: 'Sentidos Aguzados', level: 1, attribute: 'perception', ability: 'Alerta', description: 'Potenciar los sentidos sobrenaturalmente.' },
  { discipline: 'Auspex', name: 'Percepción del Aura', level: 2, attribute: 'perception', ability: 'Empatía', description: 'Ver el aura emocional de otros.' },
  { discipline: 'Auspex', name: 'Toque del Espíritu', level: 3, attribute: 'perception', ability: 'Empatía', description: 'Leer impresiones psíquicas de objetos.' },
  { discipline: 'Auspex', name: 'Telepatía', level: 4, attribute: 'intelligence', ability: 'Subterfugio', description: 'Leer pensamientos superficiales.' },
  { discipline: 'Auspex', name: 'Proyección Psíquica', level: 5, attribute: 'perception', ability: 'Ocultismo', description: 'Separar la mente del cuerpo.' },
  // Celeridad
  { discipline: 'Celeridad', name: 'Celeridad', level: 1, attribute: 'dexterity', ability: null, description: 'Cada nivel da +1 dado a Destreza o acción extra.' },
  // Dementación
  { discipline: 'Dementación', name: 'Pasión', level: 1, attribute: 'charisma', ability: 'Empatía', description: 'Intensificar emociones del objetivo.' },
  { discipline: 'Dementación', name: 'Ojos del Caos', level: 2, attribute: 'perception', ability: 'Ocultismo', description: 'Ver patrones ocultos en el caos.' },
  { discipline: 'Dementación', name: 'Voz de la Locura', level: 3, attribute: 'manipulation', ability: 'Empatía', description: 'Inducir locura temporal.' },
  { discipline: 'Dementación', name: 'Confusión', level: 4, attribute: 'manipulation', ability: 'Subterfugio', description: 'Crear confusión y caos mental.' },
  // Dominación
  { discipline: 'Dominación', name: 'Comandar', level: 1, attribute: 'manipulation', ability: 'Intimidación', description: 'Dar una orden simple de una palabra.' },
  { discipline: 'Dominación', name: 'Mesmerismo', level: 2, attribute: 'manipulation', ability: 'Liderazgo', description: 'Implantar órdenes complejas.' },
  { discipline: 'Dominación', name: 'La Mente Olvidadiza', level: 3, attribute: 'wits', ability: 'Subterfugio', description: 'Borrar o alterar recuerdos.' },
  { discipline: 'Dominación', name: 'Condicionamiento', level: 4, attribute: 'manipulation', ability: 'Liderazgo', description: 'Control a largo plazo.' },
  { discipline: 'Dominación', name: 'Posesión', level: 5, attribute: 'charisma', ability: 'Intimidación', description: 'Poseer el cuerpo de un mortal.' },
  // Fortaleza
  { discipline: 'Fortaleza', name: 'Fortaleza', level: 1, attribute: 'stamina', ability: null, description: 'Cada nivel da +1 dado para absorber daño.' },
  // Ofuscación
  { discipline: 'Ofuscación', name: 'Capa de Sombras', level: 1, attribute: 'wits', ability: 'Sigilo', description: 'Ocultarse mientras no se mueva.' },
  { discipline: 'Ofuscación', name: 'Presencia Invisible', level: 2, attribute: 'wits', ability: 'Sigilo', description: 'Moverse sin ser visto.' },
  { discipline: 'Ofuscación', name: 'Máscara de las Mil Caras', level: 3, attribute: 'manipulation', ability: 'Interpretación', description: 'Cambiar apariencia percibida.' },
  { discipline: 'Ofuscación', name: 'Desvanecerse', level: 4, attribute: 'charisma', ability: 'Sigilo', description: 'Desaparecer ante los ojos de todos.' },
  // Potencia
  { discipline: 'Potencia', name: 'Potencia', level: 1, attribute: 'strength', ability: null, description: 'Cada nivel da +1 dado a Fuerza y daño.' },
  // Presencia
  { discipline: 'Presencia', name: 'Fascinación', level: 1, attribute: 'charisma', ability: 'Expresión', description: 'Atraer la atención de todos.' },
  { discipline: 'Presencia', name: 'Mirada Aterradora', level: 2, attribute: 'charisma', ability: 'Intimidación', description: 'Causar miedo sobrenatural.' },
  { discipline: 'Presencia', name: 'Embeleso', level: 3, attribute: 'appearance', ability: 'Empatía', description: 'Crear obsesión temporal.' },
  { discipline: 'Presencia', name: 'Invocación', level: 4, attribute: 'charisma', ability: 'Subterfugio', description: 'Llamar a alguien conocido.' },
  { discipline: 'Presencia', name: 'Majestad', level: 5, attribute: 'charisma', ability: 'Intimidación', description: 'Aura de poder absoluto.' },
  // Protean
  { discipline: 'Protean', name: 'Ojos de la Bestia', level: 1, attribute: 'perception', ability: null, description: 'Ver en oscuridad total.' },
  { discipline: 'Protean', name: 'Garras de la Bestia', level: 2, attribute: 'dexterity', ability: 'Pelea', description: 'Hacer crecer garras letales.' },
  { discipline: 'Protean', name: 'Fusión con la Tierra', level: 3, attribute: 'stamina', ability: null, description: 'Hundirse en la tierra para dormir.' },
  { discipline: 'Protean', name: 'Forma de Bestia', level: 4, attribute: 'stamina', ability: null, description: 'Transformarse en lobo o murciélago.' },
  { discipline: 'Protean', name: 'Forma de Niebla', level: 5, attribute: 'stamina', ability: null, description: 'Convertirse en niebla.' },
  // Taumaturgia
  { discipline: 'Taumaturgia', name: 'Taumaturgia (general)', level: 1, attribute: 'intelligence', ability: 'Ocultismo', description: 'La mayoría de efectos taumatúrgicos.' },
  { discipline: 'Taumaturgia', name: 'Senda de la Sangre', level: 1, attribute: 'intelligence', ability: 'Ocultismo', description: 'Manipular la sangre vampírica.' },
  { discipline: 'Taumaturgia', name: 'Ritual Taumatúrgico', level: 1, attribute: 'intelligence', ability: 'Ocultismo', description: 'Ejecutar rituales mágicos.' },
];

@Component({
  selector: 'app-dice-pool-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="modal-overlay" (click)="close()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h2>Tirada de Dados</h2>
          <span class="character-name">{{ character.name }}</span>
          <button class="close-btn" (click)="close()">✕</button>
        </div>

        <div class="modal-body">
          <!-- Tabs -->
          <div class="tabs">
            <button class="tab" [class.active]="activeTab === 'common'" (click)="activeTab = 'common'">
              Tiradas Comunes
            </button>
            <button class="tab" [class.active]="activeTab === 'disciplines'" (click)="activeTab = 'disciplines'">
              Disciplinas
            </button>
            <button class="tab" [class.active]="activeTab === 'custom'" (click)="activeTab = 'custom'">
              Personalizada
            </button>
          </div>

          <!-- Tab: Tiradas Comunes -->
          @if (activeTab === 'common') {
            <div class="tab-content">
              <div class="category-section">
                <h4>Combate</h4>
                <div class="rolls-grid">
                  @for (roll of getCombatRolls(); track roll.name) {
                    <button class="roll-card" [class.active]="selectedCommonRoll?.name === roll.name" (click)="selectCommonRoll(roll)">
                      <span class="roll-name">{{ roll.name }}</span>
                      <span class="roll-attr">{{ getAttributeLabel(roll.attribute) }} + {{ roll.ability || '—' }}</span>
                      <span class="roll-pool">{{ calculateCommonPool(roll) }}d10</span>
                    </button>
                  }
                </div>
              </div>

              <div class="category-section">
                <h4>Social</h4>
                <div class="rolls-grid">
                  @for (roll of getSocialRolls(); track roll.name) {
                    <button class="roll-card" [class.active]="selectedCommonRoll?.name === roll.name" (click)="selectCommonRoll(roll)">
                      <span class="roll-name">{{ roll.name }}</span>
                      <span class="roll-attr">{{ getAttributeLabel(roll.attribute) }} + {{ roll.ability || '—' }}</span>
                      <span class="roll-pool">{{ calculateCommonPool(roll) }}d10</span>
                    </button>
                  }
                </div>
              </div>

              <div class="category-section">
                <h4>Mental / Otros</h4>
                <div class="rolls-grid">
                  @for (roll of getMentalOtherRolls(); track roll.name) {
                    <button class="roll-card" [class.active]="selectedCommonRoll?.name === roll.name" (click)="selectCommonRoll(roll)">
                      <span class="roll-name">{{ roll.name }}</span>
                      <span class="roll-attr">{{ getAttributeLabel(roll.attribute) }} + {{ roll.ability || '—' }}</span>
                      <span class="roll-pool">{{ calculateCommonPool(roll) }}d10</span>
                    </button>
                  }
                </div>
              </div>
            </div>
          }

          <!-- Tab: Disciplinas -->
          @if (activeTab === 'disciplines') {
            <div class="tab-content">
              <div class="discipline-filter">
                <label>Filtrar por disciplina:</label>
                <select [(ngModel)]="selectedDisciplineFilter">
                  <option value="">Todas</option>
                  @for (disc of availableDisciplines; track disc) {
                    <option [value]="disc">{{ disc }}</option>
                  }
                </select>
              </div>

              <div class="disciplines-list">
                @for (roll of getFilteredDisciplineRolls(); track roll.name + roll.level) {
                  <button class="discipline-card" [class.active]="selectedDisciplineRoll === roll" (click)="selectDisciplineRoll(roll)">
                    <div class="disc-header">
                      <span class="disc-name">{{ roll.name }}</span>
                      <span class="disc-level">Nivel {{ roll.level }}</span>
                    </div>
                    <span class="disc-discipline">{{ roll.discipline }}</span>
                    <span class="disc-formula">{{ getAttributeLabel(roll.attribute) }} + {{ roll.ability || '—' }}</span>
                    <p class="disc-desc">{{ roll.description }}</p>
                    <span class="disc-pool">{{ calculateDisciplinePool(roll) }}d10</span>
                  </button>
                }
              </div>
            </div>
          }

          <!-- Tab: Personalizada -->
          @if (activeTab === 'custom') {
            <div class="tab-content">
              <div class="custom-grid">
                <div class="custom-column">
                  <h4>Atributo</h4>
                  <select [(ngModel)]="selectedAttribute" (change)="onCustomChange()">
                    <option value="">-- Seleccionar --</option>
                    <optgroup label="Físicos">
                      @for (attr of physicalAttrs; track attr.key) {
                        <option [value]="attr.key">{{ attr.label }}</option>
                      }
                    </optgroup>
                    <optgroup label="Sociales">
                      @for (attr of socialAttrs; track attr.key) {
                        <option [value]="attr.key">{{ attr.label }}</option>
                      }
                    </optgroup>
                    <optgroup label="Mentales">
                      @for (attr of mentalAttrs; track attr.key) {
                        <option [value]="attr.key">{{ attr.label }}</option>
                      }
                    </optgroup>
                  </select>
                  @if (selectedAttribute) {
                    <div class="level-picker">
                      <span>Nivel:</span>
                      <div class="level-dots">
                        @for (lvl of [1,2,3,4,5]; track lvl) {
                          <button class="dot" [class.filled]="attributeLevel >= lvl" (click)="attributeLevel = lvl">●</button>
                        }
                      </div>
                      <span class="level-num">{{ attributeLevel }}</span>
                    </div>
                  }
                </div>

                <div class="custom-plus">+</div>

                <div class="custom-column">
                  <h4>Habilidad</h4>
                  <select [(ngModel)]="selectedAbility" (change)="onCustomChange()">
                    <option value="">-- Ninguna --</option>
                    <optgroup label="Talentos">
                      @for (ab of talents; track ab) {
                        <option [value]="ab">{{ ab }}</option>
                      }
                    </optgroup>
                    <optgroup label="Técnicas">
                      @for (ab of skills; track ab) {
                        <option [value]="ab">{{ ab }}</option>
                      }
                    </optgroup>
                    <optgroup label="Conocimientos">
                      @for (ab of knowledges; track ab) {
                        <option [value]="ab">{{ ab }}</option>
                      }
                    </optgroup>
                  </select>
                  @if (selectedAbility) {
                    <div class="level-picker">
                      <span>Nivel:</span>
                      <div class="level-dots">
                        @for (lvl of [0,1,2,3,4,5]; track lvl) {
                          <button class="dot" [class.filled]="abilityLevel >= lvl && lvl > 0" [class.zero]="lvl === 0 && abilityLevel === 0" (click)="abilityLevel = lvl">
                            {{ lvl === 0 ? '○' : '●' }}
                          </button>
                        }
                      </div>
                      <span class="level-num">{{ abilityLevel }}</span>
                    </div>
                  }
                </div>

                <div class="custom-plus">+</div>

                <div class="custom-column">
                  <h4>Disciplina (opcional)</h4>
                  <select [(ngModel)]="selectedCustomDiscipline" (change)="onCustomChange()">
                    <option value="">-- Ninguna --</option>
                    @for (disc of allDisciplines; track disc) {
                      <option [value]="disc">{{ disc }}</option>
                    }
                  </select>
                  @if (selectedCustomDiscipline) {
                    <div class="level-picker">
                      <span>Nivel:</span>
                      <div class="level-dots">
                        @for (lvl of [0,1,2,3,4,5]; track lvl) {
                          <button class="dot" [class.filled]="disciplineLevel >= lvl && lvl > 0" [class.zero]="lvl === 0 && disciplineLevel === 0" (click)="disciplineLevel = lvl">
                            {{ lvl === 0 ? '○' : '●' }}
                          </button>
                        }
                      </div>
                      <span class="level-num">{{ disciplineLevel }}</span>
                    </div>
                  }
                </div>
              </div>
            </div>
          }

          <!-- Resultado -->
          @if (showResult) {
            <div class="result-section">
              <div class="result-card">
                @if (currentDescription) {
                  <div class="result-description">
                    <h3>{{ currentDescription.name }}</h3>
                    <p>{{ currentDescription.description }}</p>
                    @if (currentDescription.example) {
                      <p class="example"><em>Ejemplo: {{ currentDescription.example }}</em></p>
                    }
                  </div>
                }

                <div class="result-formula">
                  <div class="formula-item">
                    <span class="formula-label">{{ currentAttributeLabel }}</span>
                    <span class="formula-value">{{ attributeLevel }}</span>
                  </div>
                  @if (selectedAbility || abilityLevel > 0) {
                    <span class="formula-op">+</span>
                    <div class="formula-item">
                      <span class="formula-label">{{ selectedAbility || 'Habilidad' }}</span>
                      <span class="formula-value">{{ abilityLevel }}</span>
                    </div>
                  }
                  @if (selectedCustomDiscipline && disciplineLevel > 0) {
                    <span class="formula-op">+</span>
                    <div class="formula-item discipline">
                      <span class="formula-label">{{ selectedCustomDiscipline }}</span>
                      <span class="formula-value">{{ disciplineLevel }}</span>
                    </div>
                  }
                  <span class="formula-op">=</span>
                  <div class="formula-total">
                    <span class="total-number">{{ totalPool }}</span>
                    <span class="total-label">d10</span>
                  </div>
                </div>

                <div class="dice-display">
                  <div class="dice-row">
                    @for (i of getDiceArray(); track i) {
                      <span class="die">🎲</span>
                    }
                  </div>
                </div>

                <div class="rules-reminder">
                  <p><strong>Tira {{ totalPool }} dados de 10 caras</strong></p>
                  <ul>
                    <li>Cada <strong>6+</strong> = 1 <span class="success">éxito</span> (dificultad estándar)</li>
                    <li>Cada <strong>1</strong> = resta 1 éxito</li>
                    <li>Más éxitos = mejor resultado</li>
                  </ul>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.9);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 20px;
    }

    .modal-content {
      background: linear-gradient(145deg, #1a1a2e 0%, #0f0f1a 100%);
      border: 2px solid #8b0000;
      border-radius: 16px;
      width: 100%;
      max-width: 1000px;
      max-height: 90vh;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .modal-header {
      padding: 20px 24px;
      border-bottom: 1px solid #2d3748;
      display: flex;
      align-items: center;
      gap: 16px;
      background: rgba(0,0,0,0.3);
    }

    .modal-header h2 {
      margin: 0;
      color: #c4a77d;
      font-size: 1.5rem;
    }

    .character-name {
      flex: 1;
      color: #888;
    }

    .close-btn {
      background: none;
      border: none;
      color: #666;
      font-size: 1.8rem;
      cursor: pointer;
      padding: 0 8px;
    }
    .close-btn:hover { color: #8b0000; }

    .modal-body {
      flex: 1;
      overflow-y: auto;
      padding: 0;
    }

    /* Tabs */
    .tabs {
      display: flex;
      background: rgba(0,0,0,0.2);
      border-bottom: 1px solid #2d3748;
    }

    .tab {
      flex: 1;
      padding: 16px;
      background: none;
      border: none;
      color: #888;
      font-size: 1rem;
      cursor: pointer;
      transition: all 0.2s;
      border-bottom: 3px solid transparent;
    }

    .tab:hover { color: #c4a77d; }
    .tab.active {
      color: #c4a77d;
      border-bottom-color: #8b0000;
      background: rgba(139, 0, 0, 0.1);
    }

    .tab-content {
      padding: 20px;
    }

    /* Category sections */
    .category-section {
      margin-bottom: 24px;
    }

    .category-section h4 {
      color: #c4a77d;
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin: 0 0 12px 0;
      padding-bottom: 8px;
      border-bottom: 1px solid #2d3748;
    }

    .rolls-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
      gap: 10px;
    }

    .roll-card {
      background: rgba(139, 0, 0, 0.1);
      border: 1px solid #2d3748;
      border-radius: 8px;
      padding: 12px;
      cursor: pointer;
      text-align: left;
      display: flex;
      flex-direction: column;
      gap: 4px;
      transition: all 0.2s;
    }

    .roll-card:hover {
      border-color: #8b0000;
      background: rgba(139, 0, 0, 0.2);
    }

    .roll-card.active {
      border-color: #8b0000;
      background: rgba(139, 0, 0, 0.3);
      box-shadow: 0 0 10px rgba(139, 0, 0, 0.3);
    }

    .roll-name {
      color: #e2e8f0;
      font-weight: 600;
      font-size: 0.95rem;
    }

    .roll-attr {
      color: #888;
      font-size: 0.8rem;
    }

    .roll-pool {
      color: #c4a77d;
      font-weight: bold;
      font-size: 1.1rem;
      margin-top: 4px;
    }

    /* Disciplines tab */
    .discipline-filter {
      margin-bottom: 16px;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .discipline-filter label {
      color: #888;
    }

    .discipline-filter select {
      padding: 8px 12px;
      background: #0f0f1a;
      border: 1px solid #2d3748;
      border-radius: 6px;
      color: #e2e8f0;
      min-width: 200px;
    }

    .disciplines-list {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 12px;
      max-height: 400px;
      overflow-y: auto;
    }

    .discipline-card {
      background: rgba(139, 0, 0, 0.1);
      border: 1px solid #2d3748;
      border-radius: 10px;
      padding: 14px;
      cursor: pointer;
      text-align: left;
      display: flex;
      flex-direction: column;
      gap: 6px;
      transition: all 0.2s;
    }

    .discipline-card:hover {
      border-color: #8b0000;
      background: rgba(139, 0, 0, 0.2);
    }

    .discipline-card.active {
      border-color: #8b0000;
      background: rgba(139, 0, 0, 0.3);
    }

    .disc-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .disc-name {
      color: #e2e8f0;
      font-weight: 600;
      font-size: 1rem;
    }

    .disc-level {
      background: #8b0000;
      color: #fff;
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 0.75rem;
    }

    .disc-discipline {
      color: #c4a77d;
      font-size: 0.85rem;
    }

    .disc-formula {
      color: #888;
      font-size: 0.8rem;
    }

    .disc-desc {
      color: #aaa;
      font-size: 0.85rem;
      margin: 4px 0;
      line-height: 1.3;
    }

    .disc-pool {
      color: #c4a77d;
      font-weight: bold;
      font-size: 1.2rem;
      margin-top: auto;
    }

    /* Custom tab */
    .custom-grid {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      flex-wrap: wrap;
    }

    .custom-column {
      flex: 1;
      min-width: 150px;
    }

    .custom-column h4 {
      color: #c4a77d;
      font-size: 0.85rem;
      margin: 0 0 10px 0;
    }

    .custom-column select {
      width: 100%;
      padding: 10px;
      background: #0f0f1a;
      border: 1px solid #2d3748;
      border-radius: 8px;
      color: #e2e8f0;
    }

    .custom-plus {
      color: #c4a77d;
      font-size: 2rem;
      font-weight: bold;
      padding-top: 30px;
    }

    .level-picker {
      margin-top: 12px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .level-picker span {
      color: #888;
      font-size: 0.85rem;
    }

    .level-dots {
      display: flex;
      gap: 4px;
    }

    .dot {
      background: none;
      border: none;
      color: #444;
      font-size: 1.2rem;
      cursor: pointer;
      padding: 2px;
      transition: all 0.15s;
    }

    .dot:hover { color: #8b0000; }
    .dot.filled { color: #8b0000; }
    .dot.zero { color: #666; }

    .level-num {
      color: #c4a77d;
      font-weight: bold;
      font-size: 1.1rem;
      min-width: 20px;
    }

    /* Result section */
    .result-section {
      padding: 20px;
      background: rgba(0,0,0,0.3);
      border-top: 1px solid #2d3748;
    }

    .result-card {
      background: linear-gradient(145deg, rgba(139, 0, 0, 0.15), rgba(139, 0, 0, 0.05));
      border: 2px solid #8b0000;
      border-radius: 12px;
      padding: 24px;
    }

    .result-description {
      margin-bottom: 20px;
      padding-bottom: 16px;
      border-bottom: 1px solid #3d3748;
    }

    .result-description h3 {
      margin: 0 0 8px 0;
      color: #c4a77d;
      font-size: 1.3rem;
    }

    .result-description p {
      margin: 0;
      color: #e2e8f0;
      line-height: 1.5;
    }

    .result-description .example {
      color: #888;
      margin-top: 8px;
    }

    .result-formula {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
      flex-wrap: wrap;
      margin-bottom: 24px;
    }

    .formula-item {
      background: rgba(0,0,0,0.4);
      padding: 12px 20px;
      border-radius: 10px;
      text-align: center;
    }

    .formula-item.discipline {
      background: rgba(139, 0, 0, 0.3);
      border: 1px solid #8b0000;
    }

    .formula-label {
      display: block;
      color: #888;
      font-size: 0.8rem;
      margin-bottom: 4px;
    }

    .formula-value {
      display: block;
      color: #e2e8f0;
      font-size: 1.8rem;
      font-weight: bold;
    }

    .formula-op {
      color: #c4a77d;
      font-size: 1.8rem;
      font-weight: bold;
    }

    .formula-total {
      background: linear-gradient(135deg, #8b0000, #5a0000);
      padding: 16px 28px;
      border-radius: 12px;
      text-align: center;
    }

    .total-number {
      display: block;
      color: #fff;
      font-size: 3rem;
      font-weight: bold;
      line-height: 1;
    }

    .total-label {
      color: #c4a77d;
      font-size: 1rem;
      text-transform: uppercase;
    }

    .dice-display {
      margin-bottom: 20px;
    }

    .dice-row {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 8px;
    }

    .die {
      font-size: 2rem;
      animation: float 2s ease-in-out infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-5px); }
    }

    .die:nth-child(2n) { animation-delay: 0.2s; }
    .die:nth-child(3n) { animation-delay: 0.4s; }
    .die:nth-child(4n) { animation-delay: 0.6s; }

    .rules-reminder {
      background: rgba(0,0,0,0.3);
      padding: 16px;
      border-radius: 8px;
      text-align: center;
    }

    .rules-reminder p {
      margin: 0 0 12px 0;
      color: #e2e8f0;
      font-size: 1.1rem;
    }

    .rules-reminder ul {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      justify-content: center;
      gap: 24px;
      flex-wrap: wrap;
    }

    .rules-reminder li {
      color: #aaa;
      font-size: 0.9rem;
    }

    .success { color: #4ade80; font-weight: bold; }

    @media (max-width: 700px) {
      .custom-grid { flex-direction: column; }
      .custom-plus { padding: 8px 0; align-self: center; }
      .rolls-grid { grid-template-columns: 1fr 1fr; }
      .disciplines-list { grid-template-columns: 1fr; }
      .rules-reminder ul { flex-direction: column; gap: 8px; }
    }
  `]
})
export class DicePoolModalComponent {
  @Input() character!: Character;
  @Input() abilities: Ability[] = [];
  @Input() characterDisciplines: Discipline[] = [];
  @Output() closeModal = new EventEmitter<void>();

  activeTab: 'common' | 'disciplines' | 'custom' = 'common';

  // Common rolls
  selectedCommonRoll: RollDescription | null = null;

  // Discipline rolls
  selectedDisciplineFilter = '';
  selectedDisciplineRoll: DisciplineRoll | null = null;

  // Custom roll
  selectedAttribute: AttributeKey | '' = '';
  selectedAbility = '';
  selectedCustomDiscipline = '';
  attributeLevel = 1;
  abilityLevel = 0;
  disciplineLevel = 0;

  // Data
  physicalAttrs = ALL_ATTRIBUTES.filter(a => ['strength', 'dexterity', 'stamina'].includes(a.key));
  socialAttrs = ALL_ATTRIBUTES.filter(a => ['charisma', 'manipulation', 'appearance'].includes(a.key));
  mentalAttrs = ALL_ATTRIBUTES.filter(a => ['perception', 'intelligence', 'wits'].includes(a.key));
  talents = ALL_ABILITIES.talents;
  skills = ALL_ABILITIES.skills;
  knowledges = ALL_ABILITIES.knowledges;
  allDisciplines = DISCIPLINES;

  get availableDisciplines(): string[] {
    const unique = new Set(DISCIPLINE_ROLLS.map(r => r.discipline));
    return Array.from(unique).sort();
  }

  get showResult(): boolean {
    return (
      this.selectedCommonRoll !== null ||
      this.selectedDisciplineRoll !== null ||
      (!!this.selectedAttribute && this.attributeLevel > 0)
    );
  }

  get totalPool(): number {
    if (this.selectedCommonRoll) {
      return this.calculateCommonPool(this.selectedCommonRoll);
    }
    if (this.selectedDisciplineRoll) {
      return this.calculateDisciplinePool(this.selectedDisciplineRoll);
    }
    return this.attributeLevel + this.abilityLevel + this.disciplineLevel;
  }

  get currentAttributeLabel(): string {
    if (this.selectedCommonRoll) {
      return this.getAttributeLabel(this.selectedCommonRoll.attribute);
    }
    if (this.selectedDisciplineRoll) {
      return this.getAttributeLabel(this.selectedDisciplineRoll.attribute);
    }
    return this.getAttributeLabel(this.selectedAttribute);
  }

  get currentDescription(): any {
    if (this.selectedCommonRoll) {
      return {
        name: this.selectedCommonRoll.name,
        description: this.selectedCommonRoll.description,
        example: this.selectedCommonRoll.example
      };
    }
    if (this.selectedDisciplineRoll) {
      return {
        name: `${this.selectedDisciplineRoll.name} (${this.selectedDisciplineRoll.discipline})`,
        description: this.selectedDisciplineRoll.description,
        example: null
      };
    }
    return null;
  }

  getCombatRolls(): RollDescription[] {
    return ROLL_DESCRIPTIONS.filter(r => r.category === 'combat');
  }

  getSocialRolls(): RollDescription[] {
    return ROLL_DESCRIPTIONS.filter(r => r.category === 'social');
  }

  getMentalOtherRolls(): RollDescription[] {
    return ROLL_DESCRIPTIONS.filter(r => r.category === 'mental' || r.category === 'other');
  }

  getFilteredDisciplineRolls(): DisciplineRoll[] {
    if (!this.selectedDisciplineFilter) {
      return DISCIPLINE_ROLLS;
    }
    return DISCIPLINE_ROLLS.filter(r => r.discipline === this.selectedDisciplineFilter);
  }

  getAttributeLabel(key: string): string {
    const attr = ALL_ATTRIBUTES.find(a => a.key === key);
    return attr?.label || key || 'Atributo';
  }

  getCharacterAttributeValue(key: string): number {
    return (this.character as any)[key] || 1;
  }

  getCharacterAbilityValue(name: string): number {
    const ability = this.abilities.find(a => a.name === name);
    return ability?.value || 0;
  }

  getCharacterDisciplineValue(name: string): number {
    const disc = this.characterDisciplines?.find(d => d.name === name);
    return disc?.value || 0;
  }

  calculateCommonPool(roll: RollDescription): number {
    const attrValue = this.getCharacterAttributeValue(roll.attribute);
    const abilityValue = roll.ability ? this.getCharacterAbilityValue(roll.ability) : 0;
    return attrValue + abilityValue;
  }

  calculateDisciplinePool(roll: DisciplineRoll): number {
    const attrValue = this.getCharacterAttributeValue(roll.attribute);
    const abilityValue = roll.ability ? this.getCharacterAbilityValue(roll.ability) : 0;
    return attrValue + abilityValue;
  }

  selectCommonRoll(roll: RollDescription): void {
    this.selectedCommonRoll = roll;
    this.selectedDisciplineRoll = null;
    this.selectedAttribute = roll.attribute as AttributeKey;
    this.selectedAbility = roll.ability || '';
    this.attributeLevel = this.getCharacterAttributeValue(roll.attribute);
    this.abilityLevel = roll.ability ? this.getCharacterAbilityValue(roll.ability) : 0;
    this.selectedCustomDiscipline = '';
    this.disciplineLevel = 0;
  }

  selectDisciplineRoll(roll: DisciplineRoll): void {
    this.selectedDisciplineRoll = roll;
    this.selectedCommonRoll = null;
    this.selectedAttribute = roll.attribute as AttributeKey;
    this.selectedAbility = roll.ability || '';
    this.attributeLevel = this.getCharacterAttributeValue(roll.attribute);
    this.abilityLevel = roll.ability ? this.getCharacterAbilityValue(roll.ability) : 0;
    this.selectedCustomDiscipline = '';
    this.disciplineLevel = 0;
  }

  onCustomChange(): void {
    this.selectedCommonRoll = null;
    this.selectedDisciplineRoll = null;

    if (this.selectedAttribute) {
      this.attributeLevel = this.getCharacterAttributeValue(this.selectedAttribute);
    }
    if (this.selectedAbility) {
      this.abilityLevel = this.getCharacterAbilityValue(this.selectedAbility);
    } else {
      this.abilityLevel = 0;
    }
    if (this.selectedCustomDiscipline) {
      this.disciplineLevel = this.getCharacterDisciplineValue(this.selectedCustomDiscipline);
    } else {
      this.disciplineLevel = 0;
    }
  }

  getDiceArray(): number[] {
    return Array.from({ length: Math.min(this.totalPool, 20) }, (_, i) => i);
  }

  close(): void {
    this.closeModal.emit();
  }
}
