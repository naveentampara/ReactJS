import { StrictMode, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { CssBaseline, ThemeProvider, useMediaQuery } from '@mui/material';
import App from './App';
import { buildTheme } from './theme';
import { AuthProvider } from './context/AuthContext';
import { FeedbackProvider } from './context/FeedbackContext';

function Root() {
  const dark = useMediaQuery('(prefers-color-scheme: dark)');
  const theme = useMemo(() => buildTheme(dark ? 'dark' : 'light'), [dark]);
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter><AuthProvider><FeedbackProvider><App /></FeedbackProvider></AuthProvider></BrowserRouter>
    </ThemeProvider>
  );
}
createRoot(document.getElementById('root')).render(<StrictMode><Root /></StrictMode>);
