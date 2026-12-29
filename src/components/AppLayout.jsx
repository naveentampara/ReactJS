import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Box, Button, Menu, MenuItem, Typography } from '@mui/material';
import { useAuth } from '../context/AuthContext';

export default function AppLayout() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [anchor, setAnchor] = useState(null);
  const light = { color: '#e9f5f0', justifyContent: 'flex-start', '&.active': { bgcolor: '#ffffff24' } };
  const go = (action) => () => { setAnchor(null); action(); };
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: { xs: 'column', md: 'row' } }}>
      <Box component="nav" aria-label="Main" sx={{ bgcolor: '#123b31', color: '#fff', p: 2, display: 'flex', gap: 1, flexDirection: { xs: 'row', md: 'column' }, alignItems: { xs: 'center', md: 'stretch' }, width: { md: 230 }, height: { md: '100vh' }, position: { md: 'sticky' }, top: 0 }}>
        <Typography variant="h5" component="span" sx={{ px: 1 }}>Tally</Typography>
        <Button component={NavLink} to="/" end sx={light}>My tasks</Button>
        <Button onClick={(e) => setAnchor(e.currentTarget)} aria-haspopup="menu" aria-expanded={Boolean(anchor)} sx={{ ...light, ml: { xs: 'auto', md: 0 }, mt: { md: 'auto' }, border: '1px solid #ffffff40' }}>
          {user.name || 'Account'} ▾
        </Button>
        <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
          <MenuItem onClick={go(() => navigate('/password'))}>Update password</MenuItem>
          <MenuItem onClick={go(signOut)}>Sign out</MenuItem>
        </Menu>
      </Box>
      <Box component="main" sx={{ flex: 1, minWidth: 0, p: { xs: 2, md: 4 }, maxWidth: 900 }}><Outlet /></Box>
    </Box>
  );
}
