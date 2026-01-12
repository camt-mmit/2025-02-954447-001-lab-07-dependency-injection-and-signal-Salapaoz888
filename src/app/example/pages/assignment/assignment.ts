import { Component, effect, inject, signal } from '@angular/core';
import { SectionStorage } from '../../services/section.storage';
import { DynamicSection } from '../../components/dynamic-section/dynamic-section';
@Component({
  selector: 'app-assignment',
  standalone: true,
  imports: [DynamicSection],
  template: `
    <div style="max-width: 800px; margin: 20px auto; font-family: sans-serif;">
      <h1 style="text-align: center; color: #444;">LAB07-08</h1>

      <div style="display: flex; gap: 10px; justify-content: center; margin-bottom: 30px;">
       

        <button
          (click)="mode.set('assignment')"
          [style.background-color]="mode() === 'assignment' ? '#007bff' : '#eee'"
          [style.color]="mode() === 'assignment' ? 'white' : 'gray'"
          [style.border-color]="mode() === 'assignment' ? '#007bff' : '#ccc'"
          style="padding: 8px 20px; border: 1px solid; border-radius: 4px; cursor: pointer;">
          Assignment
        </button>
      </div>

      @if (mode() === 'assignment') {

        <div style="margin-bottom: 20px;">
          <button (click)="addSection()" style="background-color: #28a745; color: white; border: none; padding: 10px 20px; font-size: 1em; border-radius: 4px; cursor: pointer; width: 100%;">+ Add New Section</button>
        </div>

        @for (sec of sections(); track $index) {
          <app-dynamic-section
            [sectionData]="sec"
            [sectionIndex]="$index"
            [canDeleteSection]="sections().length > 1"
            (sectionDataChange)="updateSection($index, $event)"
            (remove)="removeSection($index)"
          ></app-dynamic-section>
        }

        <div style="margin-top: 20px; text-align: right; color: gray;">
          Total Sections: {{ sections().length }}
        </div>

      } @else {

      }
    </div>
  `,
})
export class AssignmentPage {
  private readonly storage = inject(SectionStorage);

  readonly mode = signal<'example' | 'assignment'>('example');
  readonly sections = signal<number[][]>([]);

  constructor() {
    const loadedData = this.storage.get();
    // ถ้าไม่มีข้อมูลเลย ให้สร้าง default อย่างน้อย 1 section (เพราะโจทย์บอกห้ามลบถ้าน้อยกว่า 2 แปลว่าต้องมีอย่างน้อย 1 เสมอ)
    if (loadedData.length === 0) {
      this.sections.set([[0]]);
    } else {
      this.sections.set(loadedData);
    }

    effect(() => {
      this.storage.set(this.sections());
    });
  }

  addSection() {
    // สร้าง Section ใหม่พร้อม Input เริ่มต้น 1 ตัว (เพราะ Input ห้ามลบถ้ามีตัวเดียว)
    this.sections.update((secs) => [...secs, [0]]);
  }

  updateSection(index: number, newData: number[]) {
    this.sections.update((secs) => {
      const newSecs = [...secs];
      newSecs[index] = newData;
      return newSecs;
    });
  }

  removeSection(index: number) {
    if (this.sections().length > 1) {
      this.sections.update((secs) => secs.filter((_, i) => i !== index));
    }
  }
}
