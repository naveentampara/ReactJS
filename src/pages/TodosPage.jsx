import { useMemo, useState } from 'react';
import { Alert, Box, Button, LinearProgress, Skeleton, Stack, TextField, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import ConfirmDelete from '../components/ConfirmDelete';
import TodoDialog from '../components/TodoDialog';
import TodoItem from '../components/TodoItem';
import { useTodos } from '../hooks/useTodos';

export default function TodosPage() {
  const { todos, loading, error, pendingId, load, save, toggle, remove } = useTodos();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const visible = useMemo(() => todos.filter((t) =>
    (filter === 'all' || t.completed === (filter === 'completed')) &&
    `${t.title} ${t.description ?? ''}`.toLowerCase().includes(query.toLowerCase())), [todos, filter, query]);
  const done = todos.filter((t) => t.completed).length;

  let content;
  if (loading) content = <Stack spacing={1} aria-label="Loading tasks">{[1, 2, 3].map((i) => <Skeleton key={i} variant="rounded" height={90} />)}</Stack>;
  else if (error) content = <Alert severity="error" action={<Button color="inherit" onClick={load}>Retry</Button>}>{error}</Alert>;
  else if (!visible.length) content = <Typography textAlign="center" py={6}>{todos.length ? 'No tasks match. Change the search or filter.' : 'No tasks yet. Choose “Add task” to create your first one.'}</Typography>;
  else content = (
    <Stack component="ul" spacing={1} sx={{ p: 0, m: 0, listStyle: 'none' }}>
      {visible.map((t) => <TodoItem key={t.id} todo={t} pending={pendingId === t.id} onToggle={toggle} onEdit={setEditing} onDelete={setDeleting} />)}
    </Stack>
  );

  return (
    <Stack spacing={2}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" component="h1">My tasks</Typography>
        <Button variant="contained" disabled={loading || Boolean(error)} onClick={() => setEditing({})}>Add task</Button>
      </Box>
      {todos.length > 0 && (
        <Box>
          <LinearProgress variant="determinate" value={(done / todos.length) * 100} sx={{ height: 12, borderRadius: 1 }} aria-label="Tasks completed" />
          <Typography variant="body2" mt={0.5}>{done} of {todos.length} tasks completed</Typography>
        </Box>
      )}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        <TextField size="small" type="search" label="Search tasks" value={query} onChange={(e) => setQuery(e.target.value)} sx={{ flex: '1 1 220px' }} />
        <ToggleButtonGroup size="small" exclusive value={filter} onChange={(_, v) => v && setFilter(v)} aria-label="Filter tasks">
          {['all', 'active', 'completed'].map((v) => <ToggleButton key={v} value={v}>{v}</ToggleButton>)}
        </ToggleButtonGroup>
      </Box>
      {content}
      {editing && <TodoDialog todo={editing} onClose={() => setEditing(null)} onSave={async (v) => { if (await save(v)) setEditing(null); }} />}
      {deleting && <ConfirmDelete todo={deleting} onClose={() => setDeleting(null)} onConfirm={async (t) => { if (await remove(t)) setDeleting(null); }} />}
    </Stack>
  );
}
