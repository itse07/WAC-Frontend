const dateFormatters = new Map();

export function formatDate(value, language, onlyDay = false) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const locale = language === 'ar' ? 'ar' : 'en-GB';
  const key = locale + ':' + onlyDay;
  if (!dateFormatters.has(key)) {
    dateFormatters.set(key, new Intl.DateTimeFormat(locale, onlyDay ?
      { dateStyle: 'medium', timeZone: 'UTC' } : { dateStyle: 'medium', timeStyle: 'short' }));
  }
  return dateFormatters.get(key).format(date);
}
