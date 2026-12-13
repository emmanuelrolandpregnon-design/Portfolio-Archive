export function cx(...parts) {
  return parts.filter(Boolean).join(' ');
}

export function displayNameOf(user) {
  if (!user) return '';
  return user.displayName || user.email?.split('@')[0] || 'Owner';
}

export function initialsOf(user) {
  const name = displayNameOf(user);
  return name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function formatDate(ts) {
  if (!ts) return '';
  const d = new Date(ts);
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

export function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
