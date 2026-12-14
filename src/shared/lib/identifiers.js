export const arabicDigits = value => value.replace(/[٠-٩۰-۹]/g, digit => String(digit.charCodeAt(0) % 16));
export const keyPattern = /^[A-Za-z0-9_-]{32}$/;
export const objectIdPattern = /^[a-f\d]{24}$/i;

export function hideInternalIds(value, fallback) {
  return typeof value === 'string' ? value.replace(/\b[a-f\d]{24}\b|…[a-f\d]{7}\b/gi, () => fallback) : value;
}
