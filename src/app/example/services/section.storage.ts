import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SectionStorage {
  private readonly keyName = 'ng-section-data'; // คีย์ตามโจทย์กำหนด

  // ดึงข้อมูล number[][] จาก Storage
  get(): number[][] {
    const jsonText = localStorage.getItem(this.keyName);
    return JSON.parse(jsonText ?? '[]');
  }

  // บันทึกข้อมูล number[][] ลง Storage
  set(data: number[][]): void {
    const jsonText = JSON.stringify(data);
    localStorage.setItem(this.keyName, jsonText);
  }
}
