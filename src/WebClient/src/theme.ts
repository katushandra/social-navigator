import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#01939A',
      light: '#4EC3C9',
      dark: '#006064',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#FF7600',
      light: '#FFA74D',
      dark: '#C45A00',
      contrastText: '#FFFFFF',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});