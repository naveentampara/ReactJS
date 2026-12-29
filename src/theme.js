import { createTheme } from '@mui/material/styles';
const heading = { fontFamily: '"Bricolage Grotesque", system-ui, sans-serif', fontWeight: 700 };
export const buildTheme = (mode) => createTheme({
  palette: {
    mode,
    primary: { main: mode === 'dark' ? '#6fd0b3' : '#1d6b57' },
    background: mode === 'dark' ? { default: '#0f1a17', paper: '#172521' } : { default: '#f2f5f3', paper: '#fff' },
  },
  typography: { fontFamily: 'Figtree, system-ui, sans-serif', h4: heading, h3: heading, h5: heading },
  shape: { borderRadius: 8 },
  components: { MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { textTransform: 'none', fontWeight: 600 } } } },
});
