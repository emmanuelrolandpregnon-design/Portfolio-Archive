export function validateProject(data) {
  const errors = {};
  if (!data.title?.trim()) errors.title = 'Title is required';
  if (data.title && data.title.length > 120) errors.title = 'Title is too long';
  if (data.description && data.description.length > 4000) {
    errors.description = 'Description is too long';
  }
  return errors;
}

export function isValidUrl(str) {
  if (!str) return true;
  try {
    new URL(str);
    return true;
  } catch {
    return false;
  }
}
