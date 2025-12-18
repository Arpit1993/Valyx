import React from 'react';
import { TextField, type TextFieldProps } from '@mui/material';

export const CustomInput: React.FC<TextFieldProps> = (props) => {
    return (
        <TextField
            variant="outlined"
            size="small"
            fullWidth
            {...props}
        />
    );
};
