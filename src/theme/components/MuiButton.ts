import type { Components, Theme } from '@mui/material/styles';

export const MuiButton: Components<Theme>['MuiButton'] = {
    styleOverrides: {
        root: {
            textTransform: 'none',
            borderRadius: 8,
            fontWeight: 600,
        },
    },
};
