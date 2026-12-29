let todos = [
  { id: 1, title: 'Review pull request', description: 'Check keyboard navigation', priority: 'high', dueDate: '2026-12-29', completed: false },
  { id: 2, title: 'Connect the login API', description: 'Replace placeholder URL', priority: 'medium', dueDate: '2026-12-30', completed: false },
  { id: 3, title: 'Set up project theme', description: 'Colors and type scale', priority: 'low', dueDate: '', completed: true },
];
const reply = (value) => new Promise((r) => setTimeout(() => r(value), 600));
const session = async ({ email, name }) => {
  await reply();
  if (email.includes('fail')) throw new Error('Check your details and try again.');
  return { token: 'demo', user: { email, name: name || email.split('@')[0] } };
};
export const mock = {
  login: session,
  register: session,
  password: () => reply(null),
  list: () => reply([...todos]),
  create: (data) => { const t = { ...data, id: Date.now() }; todos = [t, ...todos]; return reply(t); },
  update: (id, data) => { const t = { ...data, id }; todos = todos.map((x) => (x.id === id ? t : x)); return reply(t); },
  remove: (id) => { todos = todos.filter((x) => x.id !== id); return reply(null); },
};
