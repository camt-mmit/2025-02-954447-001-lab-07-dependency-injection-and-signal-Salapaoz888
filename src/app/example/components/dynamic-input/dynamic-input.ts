import { Component, input, model, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dynamic-input',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div style="display: flex; gap: 8px; align-items: center;">
      <span style="font-weight: bold; width: 60px; text-align: right;">Number</span>

      <input
        type="number"
        [ngModel]="value()"
        (ngModelChange)="value.set($event)"
        style="flex-grow: 1; padding: 6px; border: 1px solid #ccc; border-radius: 4px;"
      />

      <button
        (click)="remove.emit()"
        [disabled]="!canDelete()"
        [style.opacity]="!canDelete() ? '0.3' : '1'"
        [style.cursor]="!canDelete() ? 'not-allowed' : 'pointer'"
        style="background-color: pink; border: 1px solid #ffcccc; padding: 6px 10px; border-radius: 4px;">
        🗑️
      </button>
    </div>
  `,
})
export class DynamicInput {
  readonly value = model.required<number>();
  readonly canDelete = input<boolean>(true); // รับค่าตรวจสอบว่าลบได้ไหม
  readonly remove = output<void>();
}
