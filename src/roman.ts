const ROMAN_MAP: Record<string, number> = {
  I: 1,
  V: 5,
  X: 10,
  L: 50,
  C: 100,
  D: 500,
  M: 1000,
};
/**
 * @param roman 
 * @returns 
 */
export function romanToDecimal(roman: string): number {
  let total = 0;

  for (let i = 0; i < roman.length; i++) {
    const currentSymbol = roman[i];
    const nextSymbol = roman[i + 1];

    const currentValue = ROMAN_MAP[currentSymbol];
    const nextValue = ROMAN_MAP[nextSymbol];

    if (nextValue && currentValue < nextValue) {
      total -= currentValue;
    } else {
      total += currentValue;
    }
  }

  return total;
}