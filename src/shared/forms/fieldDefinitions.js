export const choose = (name, options, props = {}) => ({ name, type: 'select', options, ...props });
export const pick = (name, source, props = {}) => ({ name, type: 'picker', source, ...props });
export const field = (name, type = 'text', props = {}) => ({ name, type, ...props });
export const memo = (name, props = {}) => field(name, 'textarea', { max: 2000, wide: true, ...props });
export const decimal = name => field(name, 'decimal');
export const timestamp = (name, props = {}) => field(name, 'datetime-local', props);
export const count = (name, min = 1, max = 100000) => field(name, 'number', { min, max });
export const active = () => choose('isActive', ['true', 'false'], { boolean: true });
export const currency = () => field('currency', 'text', { ltr: true, max: 3, pattern: '[A-Za-z]{3}' });
export const code = () => field('code', 'text', { max: 24, ltr: true });
const referenceHelp = {
  expense: [['INV-2026-001', 'INV-2026-001'],
    ['Enter the invoice, payment voucher, or transaction reference number.', 'أدخلي رقم الفاتورة أو سند الصرف أو مرجع العملية المالية.']],
  receipt: [['REC-2026-001', 'REC-2026-001'],
    ['Enter the receipt or transfer reference number.', 'أدخلي رقم الإيصال أو مرجع الحوالة.']],
  delivery: [['DEL-2026-001', 'DEL-2026-001'],
    ['Enter the reference number on the delivery record.', 'أدخلي الرقم المرجعي لسند التسليم.']],
};
export const reference = kind => {
  const [placeholder, help] = referenceHelp[kind];
  return field('referenceNumber', 'text', { max: 100, ltr: true, placeholder, help });
};
export const password = (name = 'password') => field(name, 'password', { newPassword: true });
export const credentials = () => [field('fullName'), field('email', 'email'), password()];
export const category = name => pick(name, 'categories', { multi: true, hideSelectionSummary: true, query: { isActive: true } });
export const activeCenter = (props = {}) => pick('centerId', 'centers', props);
export const inStages = (...stages) => row => stages.includes(row.status);
export const optionalMemo = name => memo(name, { optional: true });
export const nationalId = () => field('nationalId', 'text', { max: 9, ltr: true, inputMode: 'numeric', pattern: '[0-9٠-٩۰-۹]{9}' });
