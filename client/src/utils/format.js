export function formatNumber(value) {
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 1
  }).format(Number(value || 0));
}

export function formatWeight(value) {
  return `${formatNumber(value)} kg`;
}

export function formatDate(value) {
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(new Date(value));
}

export function formatMonthLabel(monthKey) {
  return new Intl.DateTimeFormat('en-IN', {
    month: 'long',
    year: 'numeric'
  }).format(new Date(`${monthKey}-01T00:00:00`));
}

export function titleCase(value) {
  const input = String(value || '');
  return input.charAt(0).toUpperCase() + input.slice(1);
}

export function initials(name) {
  return String(name || '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
}

export function getCurrentMonth() {
  return new Date().toISOString().slice(0, 7);
}

export function getToday() {
  return new Date().toISOString().slice(0, 10);
}
