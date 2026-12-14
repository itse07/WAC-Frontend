const calendar = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Gaza', year: 'numeric', month: '2-digit', day: '2-digit',
});

export function birthDateLimits(now = new Date()) {
  const parts = Object.fromEntries(calendar.formatToParts(now).map(({ type, value }) => [type, value]));
  const year = Number(parts.year) - 126;
  const month = Number(parts.month);
  const day = Math.min(Number(parts.day), new Date(Date.UTC(year, month, 0)).getUTCDate());
  return {
    min: new Date(Date.UTC(year, month - 1, day + 1)).toISOString().slice(0, 10),
    max: parts.year + '-' + parts.month + '-' + parts.day,
  };
}

export function currentAge(date, today) {
  if (!date || date > today) return null;
  return Number(today.slice(0, 4)) - Number(date.slice(0, 4)) - Number(today.slice(5) < date.slice(5));
}
