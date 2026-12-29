import { request, USE_MOCK } from './client';
import { mock } from './mock';

const fromApi = ({ complete, ...t }) => ({ ...t, completed: complete });
const toApi = ({ title, description, priority, completed }) =>
  ({ title, description, priority, complete: completed });

export const listTodos = async () =>
  USE_MOCK ? mock.list() : (await request('/todos/')).map(fromApi);
export const createTodo = (t) =>
  USE_MOCK ? mock.create(t) : request('/todos/new', { method: 'POST', body: toApi(t) });
export const updateTodo = (id, t) =>
  USE_MOCK ? mock.update(id, t) : request(`/todos/update/${id}`, { method: 'PUT', body: toApi(t) });
export const deleteTodo = (id) =>
  USE_MOCK ? mock.remove(id) : request(`/todos/delete/${id}`, { method: 'DELETE' });