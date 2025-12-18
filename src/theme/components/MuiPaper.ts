import type { Components, Theme } from '@mui/material/styles';

export const MuiPaperLight: Components<Theme>['MuiPaper'] = {
    styleOverrides: {
        root: {
            backgroundImage: 'none',
        },
        rounded: {
            borderRadius: 12,
        },
    },
};

export const MuiPaperDark: Components<Theme>['MuiPaper'] = {
    styleOverrides: {
        root: {
            backgroundImage: 'none',
            backdropFilter: 'blur(10px)',
            backgroundColor: 'rgba(30, 41, 59, 0.7)', // Semi-transparent for glassmorphism
        },
        rounded: {
            borderRadius: 12,
        },
    },
};
