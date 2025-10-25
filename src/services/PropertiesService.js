// my-app\src\services\PropertiesService.js

import { getJSON } from './api';

// 💥 ADD 'export' HERE
export async function fetchProperties() {
  try {
    return await getJSON('/properties');
  } catch (err) {
    // fallback: load local mock file
    const resp = await fetch('/mock/properties.json'); 
    if (!resp.ok) throw err;
    return resp.json();
  }
}

// 💥 AND ADD 'export' HERE
export async function fetchPropertyById(id) {
  try {
    return await getJSON(`/properties/${id}`);
  // 💡 Bonus: I also fixed your 'todo' by catching the error
  } catch (apiError) { 
    console.warn(`API failed to get property ${id}. Falling back to mock.`, apiError);
    // fallback to local mock
    const resp = await fetch('/mock/properties.json');
    if (!resp.ok) throw new Error('Not found');
    const items = await resp.json();
    const p = items.find((x) => x.id === id);
    if (!p) throw new Error('Not found');
    return p;
  }
}