import { useState } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';

export default function ConfirmDelete({ todo, onClose, onConfirm }) {
  const [busy, setBusy] = useState(false);
  const confirm = async () => { setBusy(true); try { await onConfirm(todo); } finally { setBusy(false); } };
  return (
    <Dialog open onClose={busy ? undefined : onClose}>
      <DialogTitle>Delete task?</DialogTitle>
      <DialogContent><DialogContentText>“{todo.title}” will be permanently deleted.</DialogContentText></DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={busy}>Cancel</Button>
        <Button color="error" variant="contained" onClick={confirm} disabled={busy}>{busy ? 'Deleting…' : 'Delete task'}</Button>
      </DialogActions>
    </Dialog>
  );
}
