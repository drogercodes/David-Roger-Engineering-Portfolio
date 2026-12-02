/** Camera detections must be valid retail identities, not merely digit strings. */
export function validRetailBarcode(value: string): boolean {
  if (!/^\d{8}$|^\d{12}$|^\d{13}$|^\d{14}$/.test(value)) return false;
  const digits = [...value].map(Number);
  const check = digits.pop()!;
  let sum = 0;
  for (let i = digits.length - 1, weight = 3; i >= 0; i--, weight = weight === 3 ? 1 : 3) sum += digits[i] * weight;
  return (10 - (sum % 10)) % 10 === check;
}

/** Require two consecutive identical valid detections before accepting camera output. */
export function confirmRetailDetection(previous: string | null, detected: string): { next: string | null; confirmed: boolean } {
  const value = detected.trim();
  if (!validRetailBarcode(value)) return { next: null, confirmed: false };
  return { next: value, confirmed: previous === value };
}
