import { Button, Stack, TextField, Typography } from '@mui/material';
import { updatePassword } from '../api/authApi';
import { useNotify } from '../context/FeedbackContext';
import { useForm } from '../hooks/useForm';
import * as check from '../utils/validators';

export default function PasswordPage() {
  const notify = useNotify();
  const { field, submit, busy, reset } = useForm({ current: '', next: '', confirm: '' }, (v) => ({
    current: check.required(v.current),
    next: check.password(v.next) || (v.next === v.current ? 'Choose a different password' : ''),
    confirm: check.matches(v.confirm, v.next),
  }));
  const onSubmit = submit(async (v) => {
    try {
      await updatePassword({ currentPassword: v.current, newPassword: v.next });
      reset();
      notify('Password updated');
    } catch (e) { notify(e.message, 'error'); }
  });
  return (
    <Stack component="form" noValidate onSubmit={onSubmit} spacing={1} sx={{ maxWidth: 420 }}>
      <Typography variant="h4" component="h1" sx={{ pb: 2 }}>Update password</Typography>
      <TextField label="Current password" type="password" autoComplete="current-password" {...field('current')} />
      <TextField label="New password" type="password" autoComplete="new-password" {...field('next')} />
      <TextField label="Confirm new password" type="password" autoComplete="new-password" {...field('confirm')} />
      <Button type="submit" variant="contained" disabled={busy}>{busy ? 'Updating…' : 'Update password'}</Button>
    </Stack>
  );
}
