export function isValidEcuadorianID(ci: string): boolean {
  if (!/^\d{10}$/.test(ci)) return false;

  const provinceCode = parseInt(ci.substring(0, 2), 10);
  const thirdDigit = parseInt(ci[2], 10);
  const digits = ci.split('').map(Number);

  if (provinceCode < 1 || provinceCode > 24) return false;
  if (thirdDigit >= 6) return false;
  if (ci === '0000000000' || parseInt(ci, 10) === 0) return false;

  let total = 0;
  for (let i = 0; i < 9; i++) {
    let value = digits[i];
    if (i % 2 === 0) {
      value *= 2;
      if (value > 9) value -= 9;
    }
    total += value;
  }

  const expectedCheckDigit = (10 - (total % 10)) % 10;
  return expectedCheckDigit === digits[9];
}
