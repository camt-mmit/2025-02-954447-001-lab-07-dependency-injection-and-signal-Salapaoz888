import { Component, computed, input, model, output } from '@angular/core';
import { DynamicInput } from '../dynamic-input/dynamic-input';

@Component({
  selector: 'app-dynamic-section',
  standalone: true,
  imports: [DynamicInput],
  template: `
    <div style="border: 1px solid #ddd; padding: 15px; margin-bottom: 15px; border-radius: 8px; background-color: white;">

      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; padding-bottom: 10px; border-bottom: 2px solid #eee;">

        <button
          (click)="addNumber()"
          style="background-color: blue; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-weight: bold;">
          + Input
        </button>

        <h3 style="margin: 0; color: #333;">
          Section {{ sectionIndex() + 1 }}
          <span style="color: gray; font-size: 0.8em;">({{ sectionData().length }})</span>
        </h3>

        <button
          (click)="remove.emit()"
          [disabled]="!canDeleteSection()"
          [style.opacity]="!canDeleteSection() ? '0.3' : '1'"
          [style.cursor]="!canDeleteSection() ? 'not-allowed' : 'pointer'"
          style="background-color: pink; border: 1px solid #ffcccc; padding: 6px 12px; border-radius: 4px; font-size: 1.2em;">
          🗑️
        </button>
      </div>

      @for (num of sectionData(); track $index) {
        <div style="margin-bottom: 8px;">
           <app-dynamic-input
            [value]="num"
            (valueChange)="updateNumber($index, $event)"
            (remove)="removeNumber($index)"
            [canDelete]="sectionData().length > 1"
          ></app-dynamic-input>
        </div>
      }

      <div style="margin-top: 15px; text-align: right; border-top: 1px solid #eee; padding-top: 10px;">
        <span style="font-size: 1.1em; font-weight: bold;">Result: <u>{{ result() }}</u></span>
      </div>
    </div>
  `,
})
export class DynamicSection {
  readonly sectionData = model.required<number[]>();

  // รับ index มาเพื่อแสดงเลข Section 1, 2, 3
  readonly sectionIndex = input.required<number>();

  // รับค่า boolean มาว่าลบ Section ได้ไหม
  readonly canDeleteSection = input.required<boolean>();

  readonly remove = output<void>();

  readonly result = computed(() => {
    return this.sectionData().reduce((sum, current) => sum + (current || 0), 0);
  });

  addNumber() {
    this.sectionData.update((nums) => [...nums, 0]);
  }

  updateNumber(index: number, newValue: number) {
    this.sectionData.update((nums) => {
      const newNums = [...nums];
      newNums[index] = newValue;
      return newNums;
    });
  }

  removeNumber(index: number) {
    // เพิ่มการป้องกันใน Logic ด้วย (แม้ปุ่มจะกดไม่ได้แล้วก็ตาม)
    if (this.sectionData().length > 1) {
      this.sectionData.update((nums) => nums.filter((_, i) => i !== index));
    }
  }
}
