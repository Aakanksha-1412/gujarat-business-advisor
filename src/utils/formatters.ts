/**
 * Formats a number into Indian Rupees (INR) format (e.g. ₹1,00,000).
 */
export function formatINR(amount: number | string | undefined | null): string {
  if (amount === undefined || amount === null || isNaN(Number(amount))) {
    return '₹0';
  }
  const numericAmount = Math.round(Number(amount));
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(numericAmount);
}

/**
 * Formats standard numbers with Indian grouping commas (e.g., 1,00,000).
 */
export function formatNumberIN(value: number | undefined | null): string {
  if (value === undefined || value === null || isNaN(Number(value))) {
    return '0';
  }
  return new Intl.NumberFormat('en-IN').format(value);
}

/**
 * Formats a percentage string or number.
 */
export function formatPercent(value: number | string | undefined | null): string {
  if (value === undefined || value === null) return '0%';
  return `${value}%`;
}
