import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Character } from '../../models/character.model';
import { AttributeDotsComponent } from '../attribute-dots/attribute-dots.component';

@Component({
  selector: 'app-character-card',
  standalone: true,
  imports: [CommonModule, AttributeDotsComponent],
  template: `
    <div class="card" (click)="onCardClick()">
      <div class="card-header">
        <div class="clan-icon">{{ getClanInitial() }}</div>
        <div class="header-info">
          <h3 class="name">{{ character.name || 'Sin Nombre' }}</h3>
          <span class="clan">{{ character.clan }}</span>
        </div>
        <div class="generation">
          <span class="gen-label">Gen</span>
          <span class="gen-value">{{ character.generation }}</span>
        </div>
      </div>

      <div class="card-body">
        <div class="stats-section">
          <div class="stat-group">
            <span class="group-label">Físicos</span>
            <div class="stat-row">
              <span class="stat-name">FUE</span>
              <app-attribute-dots [value]="character.strength" [readonly]="true" />
            </div>
            <div class="stat-row">
              <span class="stat-name">DES</span>
              <app-attribute-dots [value]="character.dexterity" [readonly]="true" />
            </div>
            <div class="stat-row">
              <span class="stat-name">RES</span>
              <app-attribute-dots [value]="character.stamina" [readonly]="true" />
            </div>
          </div>

          <div class="stat-group">
            <span class="group-label">Sociales</span>
            <div class="stat-row">
              <span class="stat-name">CAR</span>
              <app-attribute-dots [value]="character.charisma" [readonly]="true" />
            </div>
            <div class="stat-row">
              <span class="stat-name">MAN</span>
              <app-attribute-dots [value]="character.manipulation" [readonly]="true" />
            </div>
            <div class="stat-row">
              <span class="stat-name">APA</span>
              <app-attribute-dots [value]="character.appearance" [readonly]="true" />
            </div>
          </div>

          <div class="stat-group">
            <span class="group-label">Mentales</span>
            <div class="stat-row">
              <span class="stat-name">PER</span>
              <app-attribute-dots [value]="character.perception" [readonly]="true" />
            </div>
            <div class="stat-row">
              <span class="stat-name">INT</span>
              <app-attribute-dots [value]="character.intelligence" [readonly]="true" />
            </div>
            <div class="stat-row">
              <span class="stat-name">AST</span>
              <app-attribute-dots [value]="character.wits" [readonly]="true" />
            </div>
          </div>
        </div>

        <div class="footer-stats">
          <div class="footer-stat">
            <span class="footer-label">Humanidad</span>
            <span class="footer-value">{{ character.humanity }}</span>
          </div>
          <div class="footer-stat">
            <span class="footer-label">Voluntad</span>
            <span class="footer-value">{{ character.willpower }}</span>
          </div>
          <div class="footer-stat blood">
            <span class="footer-label">Sangre</span>
            <span class="footer-value">{{ character.blood_pool }}</span>
          </div>
        </div>
      </div>

      <div class="card-actions">
        <button class="action-btn dice" (click)="onRollDice($event)" title="Tirar dados">
          🎲
        </button>
        <button class="action-btn edit" (click)="onEdit($event)" title="Editar">
          ✏️
        </button>
        <button class="action-btn delete" (click)="onDelete($event)" title="Eliminar">
          🗑️
        </button>
      </div>
    </div>
  `,
  styles: [`
    .card {
      background: linear-gradient(145deg, #1a1a2e 0%, #16213e 100%);
      border: 1px solid #2d3748;
      border-radius: 12px;
      padding: 16px;
      cursor: pointer;
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }

    .card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 25px rgba(139, 0, 0, 0.3);
      border-color: #8b0000;
    }

    .card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, #8b0000, #a52a2a, #8b0000);
    }

    .card-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
      padding-bottom: 12px;
      border-bottom: 1px solid #2d3748;
    }

    .clan-icon {
      width: 48px;
      height: 48px;
      background: linear-gradient(135deg, #8b0000, #4a0000);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.4rem;
      font-weight: bold;
      color: #c4a77d;
      text-shadow: 0 2px 4px rgba(0,0,0,0.5);
    }

    .header-info {
      flex: 1;
    }

    .name {
      margin: 0;
      font-size: 1.2rem;
      color: #e2e8f0;
      font-weight: 600;
    }

    .clan {
      font-size: 0.85rem;
      color: #c4a77d;
    }

    .generation {
      text-align: center;
      padding: 8px 12px;
      background: rgba(139, 0, 0, 0.2);
      border-radius: 8px;
    }

    .gen-label {
      display: block;
      font-size: 0.7rem;
      color: #888;
      text-transform: uppercase;
    }

    .gen-value {
      font-size: 1.4rem;
      font-weight: bold;
      color: #c4a77d;
    }

    .card-body {
      padding: 8px 0;
    }

    .stats-section {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
      margin-bottom: 16px;
    }

    .stat-group {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .group-label {
      font-size: 0.7rem;
      text-transform: uppercase;
      color: #666;
      letter-spacing: 1px;
      margin-bottom: 4px;
    }

    .stat-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .stat-name {
      font-size: 0.75rem;
      color: #888;
      width: 28px;
    }

    .footer-stats {
      display: flex;
      justify-content: space-around;
      padding-top: 12px;
      border-top: 1px solid #2d3748;
    }

    .footer-stat {
      text-align: center;
    }

    .footer-label {
      display: block;
      font-size: 0.7rem;
      color: #666;
      text-transform: uppercase;
    }

    .footer-value {
      font-size: 1.2rem;
      font-weight: bold;
      color: #e2e8f0;
    }

    .footer-stat.blood .footer-value {
      color: #8b0000;
    }

    .card-actions {
      position: absolute;
      top: 12px;
      right: 12px;
      display: flex;
      gap: 4px;
      opacity: 0;
      transition: opacity 0.2s ease;
    }

    .card:hover .card-actions {
      opacity: 1;
    }

    .action-btn {
      width: 32px;
      height: 32px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 1rem;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
    }

    .action-btn.dice {
      background: rgba(139, 0, 0, 0.3);
    }

    .action-btn.dice:hover {
      background: rgba(139, 0, 0, 0.6);
    }

    .action-btn.edit {
      background: rgba(196, 167, 125, 0.2);
    }

    .action-btn.edit:hover {
      background: rgba(196, 167, 125, 0.4);
    }

    .action-btn.delete {
      background: rgba(220, 53, 69, 0.2);
    }

    .action-btn.delete:hover {
      background: rgba(220, 53, 69, 0.4);
    }
  `]
})
export class CharacterCardComponent {
  @Input() character!: Character;
  @Output() cardClick = new EventEmitter<Character>();
  @Output() rollDice = new EventEmitter<Character>();
  @Output() edit = new EventEmitter<Character>();
  @Output() delete = new EventEmitter<Character>();

  getClanInitial(): string {
    return this.character.clan?.charAt(0).toUpperCase() || 'V';
  }

  onCardClick(): void {
    this.cardClick.emit(this.character);
  }

  onRollDice(event: Event): void {
    event.stopPropagation();
    this.rollDice.emit(this.character);
  }

  onEdit(event: Event): void {
    event.stopPropagation();
    this.edit.emit(this.character);
  }

  onDelete(event: Event): void {
    event.stopPropagation();
    this.delete.emit(this.character);
  }
}
