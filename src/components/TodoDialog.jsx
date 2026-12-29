import { Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, TextField } from '@mui/material';
import { useForm } from '../hooks/useForm';

const blank = { title: '', description: '', priority: 'medium', completed: false };
const DESC_MAX = 10; // keep the same as FastAPI

export default function TodoDialog({ todo, onClose, onSave }) {
  const { field, submit, busy } = useForm({ ...blank, ...todo }, (v) => ({
    title: v.title.trim().length >= 3 ? '' : 'Title needs at least 3 characters',
    description: v.description.length <= DESC_MAX ? '' : `Use at most ${DESC_MAX} characters`,
  }));

  return (
    <Dialog open onClose={busy ? undefined : onClose} fullWidth maxWidth="xs">
      <form noValidate onSubmit={submit(onSave)}>
        <DialogTitle>{todo.id ? 'Edit task' : 'Add task'}</DialogTitle>
        <DialogContent>
          <TextField autoFocus margin="dense" label="Title" {...field('title')} />
          <TextField margin="dense" label="Description" multiline minRows={3}
            inputProps={{ maxLength: DESC_MAX }} {...field('description')} />
          <TextField margin="dense" label="Priority" select {...field('priority')}>
            {['low', 'medium', 'high'].map((p) => <MenuItem key={p} value={p}>{p}</MenuItem>)}
          </TextField>
          <TextField margin="dense" label="Status" select {...field('completed')}>
  <MenuItem value={false}>Not completed</MenuItem>
  <MenuItem value={true}>Completed</MenuItem>
</TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} disabled={busy}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={busy}>
            {busy ? 'Saving…' : todo.id ? 'Save changes' : 'Add task'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}