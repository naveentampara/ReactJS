import { memo } from 'react';
import { Box, Button, Checkbox, Chip, Paper, Typography } from '@mui/material';

const colors = { high: 'error', medium: 'warning', low: 'info' };

function TodoItem({ todo, pending, onToggle, onEdit, onDelete }) {
  return (
    <Paper component="li" variant="outlined" sx={{ p: 1.5, display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'flex-start' }}>
      <Checkbox checked={todo.completed} disabled={pending} onChange={() => onToggle(todo)} inputProps={{ 'aria-label': `Completed: ${todo.title}` }} />
      <Box sx={{ flex: '1 1 200px', minWidth: 0, overflowWrap: 'anywhere' }}>
        <Typography component="h2" fontWeight={600} sx={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>{todo.title}</Typography>
        <Typography variant="body2" color="text.secondary">{todo.description}</Typography>
        <Box sx={{ mt: 1, display: 'flex', gap: 1, alignItems: 'center' }}>
          <Chip size="small" variant="outlined" color={colors[todo.priority]} label={`${todo.priority} priority`} />
          {todo.dueDate && <Typography variant="caption">Due {todo.dueDate}</Typography>}
        </Box>
      </Box>
      <Box sx={{ ml: 'auto' }}>
        <Button disabled={pending} onClick={() => onEdit(todo)} aria-label={`Edit ${todo.title}`}>Edit</Button>
        <Button color="error" disabled={pending} onClick={() => onDelete(todo)} aria-label={`Delete ${todo.title}`}>Delete</Button>
      </Box>
    </Paper>
  );
}
export default memo(TodoItem);
