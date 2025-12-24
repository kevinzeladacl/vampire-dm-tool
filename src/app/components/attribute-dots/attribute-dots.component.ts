import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-attribute-dots',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dots-container">
      <span class="label" *ngIf="label">{{ label }}</span>
      <div class="dots">
        @for (dot of dots; track $index) {
          <span
            class="dot"
            [class.filled]="dot <= value"
            [class.readonly]="readonly"
            (click)="!readonly && setValue($index + 1)"
            (mouseenter)="!readonly && (hoverValue = $index + 1)"
            (mouseleave)="!readonly && (hoverValue = 0)"
            [class.hover]="!readonly && hoverValue > 0 && dot <= hoverValue"
          >
            {{ dot <= value ? '●' : '○' }}
          </span>
        }
        <span class="value-display" *ngIf="showValue">({{ value }})</span>
      </div>
    </div>
  `,
  styles: [`
    .dots-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 4px 0;
    }

    .label {
      color: #c4a77d;
      font-size: 0.9rem;
      min-width: 120px;
    }

    .dots {
      display: flex;
      gap: 4px;
      align-items: center;
    }

    .dot {
      font-size: 1.1rem;
      color: #666;
      cursor: pointer;
      transition: all 0.15s ease;
      user-select: none;
    }

    .dot.filled {
      color: #8b0000;
    }

    .dot.hover {
      color: #a52a2a;
      transform: scale(1.1);
    }

    .dot.readonly {
      cursor: default;
    }

    .value-display {
      color: #666;
      font-size: 0.8rem;
      margin-left: 8px;
    }
  `]
})
export class AttributeDotsComponent {
  @Input() value = 0;
  @Input() max = 5;
  @Input() min = 0;
  @Input() label = '';
  @Input() readonly = false;
  @Input() showValue = false;
  @Output() valueChange = new EventEmitter<number>();

  hoverValue = 0;

  get dots(): number[] {
    return Array.from({ length: this.max }, (_, i) => i + 1);
  }

  setValue(newValue: number): void {
    // Si hacen click en el valor actual, lo reduce (toggle)
    if (newValue === this.value && this.value > this.min) {
      this.value = newValue - 1;
    } else {
      this.value = Math.max(this.min, Math.min(this.max, newValue));
    }
    this.valueChange.emit(this.value);
  }
}
