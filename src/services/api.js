// Small wrapper — change baseURL to your API when ready
const API_BASE = process.env.REACT_APP_API_URL || '';

async function getJSON(path) {
  const res = await fetch(`${API_BASE}${path}`);
  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }
  return res.json();
}
