// Simple fake auth for demo. Replace with real API later.
async function loginApi(email, password) {
  // pretend call
  await new Promise((r) => setTimeout(r, 600));
  if (!email || !password) throw new Error('Invalid credentials');
  return { id: '1', name: 'Demo User', email, token: 'demo-token' };
}

async function registerApi(name, email, password) {
  await new Promise((r) => setTimeout(r, 700));
  return { id: '2', name, email, token: 'demo-token' };
}
