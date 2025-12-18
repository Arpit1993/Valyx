import React from 'react';
import { Button, type ButtonProps } from '@mui/material';

// We can extend ButtonProps to add custom variants if needed
interface CustomButtonProps extends ButtonProps {
    // Add any custom props here
}

export const CustomButton: React.FC<CustomButtonProps> = (props) => {
    return (
        <Button {...props} />
    );
};
