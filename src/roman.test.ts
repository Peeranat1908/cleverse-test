// src/roman.test.ts
import { romanToDecimal } from './roman';

describe('Roman to Decimal Kata', () => {
  test('ควรแปลงสัญลักษณ์พื้นฐานตัวเดียวได้ถูกต้อง', () => {
    expect(romanToDecimal('I')).toBe(1);
    expect(romanToDecimal('V')).toBe(5);
    expect(romanToDecimal('X')).toBe(10);
    expect(romanToDecimal('M')).toBe(1000);
  });

  test('ควรจัดการกรณีการบวก (Addition) ได้ถูกต้อง', () => {
    expect(romanToDecimal('II')).toBe(2);
    expect(romanToDecimal('VI')).toBe(6);
    expect(romanToDecimal('MMVI')).toBe(2006);
  });

  test('ควรจัดการกรณีการลบ (Subtraction) ได้ถูกต้อง', () => {
    expect(romanToDecimal('IV')).toBe(4);
    expect(romanToDecimal('IX')).toBe(9);
    expect(romanToDecimal('XL')).toBe(40);
    expect(romanToDecimal('XC')).toBe(90);
  });

  test('ควรจัดการเคสที่ซับซ้อนตามโจทย์กำหนดได้', () => {
    // 1000 + (1000-100) + (50-10) + (5-1) = 1944
    expect(romanToDecimal('MCMXLIV')).toBe(1944);
    expect(romanToDecimal('MCMIII')).toBe(1903);
  });
});