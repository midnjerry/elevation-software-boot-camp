/** Keeps a quantity a whole number between 1 and the stock on hand. */
export function clampQuantity(value: number, stock: number): number {
  if (!Number.isFinite(value)) {
    return 1;
  }
  return Math.min(Math.max(Math.trunc(value), 1), Math.max(stock, 1));
}
