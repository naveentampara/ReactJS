import { createContext, useCallback, useContext, useState } from 'react';
import { Alert, Snackbar } from '@mui/material';

const Ctx = createContext(null);
export const useNotify = () => useContext(Ctx);
export function FeedbackProvider({ children }) {
  const [note, setNote] = useState({ open: false, message: '', severity: 'success' });
  const notify = useCallback((message, severity = 'success') => setNote({ open: true, message, severity }), []);
  const close = () => setNote((n) => ({ ...n, open: false }));
  return (
    <Ctx.Provider value={notify}>
      {children}
      <Snackbar open={note.open} autoHideDuration={3000} onClose={close} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity={note.severity} variant="filled" onClose={close}>{note.message}</Alert>
      </Snackbar>
    </Ctx.Provider>
  );
}
