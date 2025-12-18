import { createTheme } from '@mui/material/styles';
import { MuiButton } from './components/MuiButton';
import { MuiPaperDark } from './components/MuiPaper';

export const darkTheme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#818cf8', // Indigo 400
            light: '#a5b4fc',
            dark: '#6366f1',
            contrastText: '#0f172a',
        },
        secondary: {
            main: '#f472b6', // Pink 400
            light: '#fbcfe8',
            dark: '#ec4899',
            contrastText: '#0f172a',
        },
        background: {
            default: '#0f172a', // Slate 900
            paper: '#1e293b', // Slate 800
        },
        text: {
            primary: '#f1f5f9',
            secondary: '#94a3b8',
        },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    },
    components: {
        MuiButton,
        MuiPaper: MuiPaperDark,
    },
});

