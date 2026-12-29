import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Alert, Box, Button, Link, MenuItem, Stack, TextField, Typography } from '@mui/material';
import * as api from '../api/authApi';
import { useAuth } from '../context/AuthContext';
import { useForm } from '../hooks/useForm';
import * as check from '../utils/validators';

const initial = {
  username: '', first_name: '', last_name: '', email: '',
  password: '', confirm: '', role: 'user', is_active: 'true',
};

export default function AuthPage({ isRegister = false }) {
  const { signIn } = useAuth();
  const [error, setError] = useState('');
  const { field, submit, busy } = useForm(initial, (v) => ({
    username: check.required(v.username),
    password: isRegister ? check.password(v.password) : check.required(v.password),
    ...(isRegister && {
      first_name: check.required(v.first_name),
      last_name: check.required(v.last_name),
      email: check.email(v.email),
      confirm: check.matches(v.confirm, v.password),
    }),
  }));

  const onSubmit = submit(async ({ confirm, is_active, ...values }) => {
    setError('');
    try {
      const session = isRegister
        ? await api.register({ ...values, is_active: is_active === 'true' })
        : await api.login({ username: values.username, password: values.password });
      signIn(session);
      navigate("/login")
    } catch (e) {
      setError(e.message);
    }
  });

     const full = { gridColumn: '1 / -1' };

  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: { md: '1fr 1fr' }, gridTemplateRows: { xs: 'auto 1fr', md: 'none' } }}>
      <Box sx={{ bgcolor: '#123b31', color: '#e9f5f0', p: { xs: 4, md: 6 }, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', position: { md: 'sticky' }, top: 0, height: { md: '100vh' } }}>
        <Typography variant="h3" component="p" sx={{ maxWidth: '11ch' }}>Get today’s list done.</Typography>
        <Typography sx={{ mt: 2 }}>Tally keeps your tasks, priorities and due dates in one place.</Typography>
      </Box>

      <Box component="form" noValidate onSubmit={onSubmit} sx={{ alignSelf: 'center', justifySelf: 'center', width: '100%', maxWidth: isRegister ? 640 : 420, p: 3, display: 'grid', columnGap: 2, rowGap: 1, gridTemplateColumns: isRegister ? 'repeat(auto-fit, minmax(240px, 1fr))' : '1fr' }}>
        <Typography variant="h4" component="h1" sx={{ ...full, pb: 2 }}>{isRegister ? 'Create your account' : 'Sign in'}</Typography>
        {error && <Alert severity="error" sx={full}>{error}</Alert>}

        <TextField label="Username" autoComplete="username" {...field('username')} />
        {isRegister && (
          <>
            <TextField label="Email" type="email" autoComplete="email" {...field('email')} />
            <TextField label="First name" autoComplete="given-name" {...field('first_name')} />
            <TextField label="Last name" autoComplete="family-name" {...field('last_name')} />
          </>
        )}
        <TextField label="Password" type="password" autoComplete={isRegister ? 'new-password' : 'current-password'} {...field('password')} />
        {isRegister && (
          <>
            <TextField label="Confirm password" type="password" autoComplete="new-password" {...field('confirm')} />
            <TextField select label="Role" {...field('role')}>
              <MenuItem value="user">User</MenuItem>
              <MenuItem value="admin">Admin</MenuItem>
            </TextField>
            <TextField select label="Active" {...field('is_active')}>
              <MenuItem value="true">Yes</MenuItem>
              <MenuItem value="false">No</MenuItem>
            </TextField>
          </>
        )}

        <Button type="submit" variant="contained" size="large" disabled={busy} sx={full}>
          {busy ? 'Please wait…' : isRegister ? 'Create account' : 'Sign in'}
        </Button>
        <Link component={RouterLink} to={isRegister ? '/login' : '/register'} sx={full}>
          {isRegister ? 'I already have an account' : 'Create an account'}
        </Link>
      </Box>
    </Box>
  );
}