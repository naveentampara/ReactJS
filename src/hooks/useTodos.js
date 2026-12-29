import { useCallback, useEffect, useState } from 'react';
import * as api from '../api/todoApi';
import { useNotify } from '../context/FeedbackContext';

export function useTodos() {
  const notify = useNotify();
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pendingId, setPendingId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try { setTodos(await api.listTodos()); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  // Returns true on success so dialogs know when to close.
  const run = useCallback(async (action, message) => {
    try { await action(); notify(message); return true; }
    catch (e) { notify(e.message, 'error'); return false; }
  }, [notify]);

  const save = useCallback(({ id, ...data }) => run(async () => {
    const saved = id ? await api.updateTodo(id, data) : await api.createTodo(data);
    setTodos((list) => (id ? list.map((t) => (t.id === id ? saved : t)) : [saved, ...list]));
  }, id ? 'Changes saved' : 'Task added'), [run]);

  const toggle = useCallback(async (todo) => {
    setPendingId(todo.id);
    await save({ ...todo, completed: !todo.completed });
    setPendingId(null);
  }, [save]);

  const remove = useCallback(({ id }) => run(async () => {
    await api.deleteTodo(id);
    setTodos((list) => list.filter((t) => t.id !== id));
  }, 'Task deleted'), [run]);

  return { todos, loading, error, pendingId, load, save, toggle, remove };
}
