export function lerRota() {
  try {
    const ids = JSON.parse(localStorage.getItem('hg-rota') || '[]');
    return Array.isArray(ids) ? ids.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}
