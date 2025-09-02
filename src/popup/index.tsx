import React from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { PhotoProvider } from '../contexts/PhotoContext';
import App from './App';
import theme from '../utils/theme';

const container = document.getElementById('root');
const root = createRoot(container!);

root.render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <PhotoProvider>
        <App />
      </PhotoProvider>
    </ThemeProvider>
  </React.StrictMode>
);


