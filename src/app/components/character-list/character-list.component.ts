import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Character } from '../../models/character.model';
import { CharacterCardComponent } from '../character-card/character-card.component';

@Component({
  selector: 'app-character-list',
  standalone: true,
  imports: [CommonModule, CharacterCardComponent],
  template: `
    <div class="list-container">
      @if (characters.length === 0) {
        <div class="empty-state">
          <div class="empty-icon">🧛</div>
          <h3>No hay personajes</h3>
          <p>Crea tu primer personaje para comenzar</p>
          <button class="create-btn" (click)="createNew.emit()">
            + Crear Personaje
          </button>
        </div>
      } @else {
        <div class="cards-grid">
          @for (char of characters; track char.id) {
            <app-character-card
              [character]="char"
              (cardClick)="select.emit($event)"
              (rollDice)="rollDice.emit($event)"
              (edit)="edit.emit($event)"
              (delete)="delete.emit($event)"
            />
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .list-container {
      padding: 24px;
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 400px;
      text-align: center;
    }

    .empty-icon {
      font-size: 5rem;
      margin-bottom: 16px;
      opacity: 0.5;
    }

    .empty-state h3 {
      color: #c4a77d;
      margin: 0 0 8px 0;
      font-size: 1.5rem;
    }

    .empty-state p {
      color: #666;
      margin: 0 0 24px 0;
    }

    .create-btn {
      padding: 16px 32px;
      background: linear-gradient(135deg, #8b0000, #4a0000);
      border: none;
      color: #fff;
      border-radius: 12px;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .create-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 20px rgba(139, 0, 0, 0.4);
    }

    .cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 24px;
    }
  `]
})
export class CharacterListComponent {
  @Input() characters: Character[] = [];
  @Output() select = new EventEmitter<Character>();
  @Output() rollDice = new EventEmitter<Character>();
  @Output() edit = new EventEmitter<Character>();
  @Output() delete = new EventEmitter<Character>();
  @Output() createNew = new EventEmitter<void>();
}
