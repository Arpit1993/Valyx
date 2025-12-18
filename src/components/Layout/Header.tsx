import React from 'react';
import { AppBar, Toolbar, Typography, IconButton, Box, useTheme } from '@mui/material';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import SaveIcon from '@mui/icons-material/Save';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { toggleTheme } from '../../store/slices/appSlice';
import { saveWorkflowThunk } from '../../store/slices/workflowSlice';
import { CustomButton } from '../../core-components/Button/CustomButton';
import { UI_TEXT } from '../../constants/appConstants';


const Header: React.FC = () => {
    const dispatch = useAppDispatch();
    const mode = useAppSelector((state) => state.app.mode);
    const { workflowName, loading } = useAppSelector((state) => state.workflow);
    const theme = useTheme();

    const handleSave = () => {
        dispatch(saveWorkflowThunk());
    };

    return (
        <AppBar position="fixed" color="default" sx={{ zIndex: theme.zIndex.drawer + 1, borderBottom: 1, borderColor: 'divider' }} elevation={0}>
            <Toolbar variant="dense">
                <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1, fontWeight: 700, color: 'primary.main' }}>
                    Valyx Workflow Builder
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Typography variant="body2" color="text.secondary">
                        {workflowName}
                    </Typography>

                    <CustomButton
                        variant="contained"
                        startIcon={<SaveIcon />}
                        onClick={handleSave}
                        disabled={loading}
                        size="small"
                    >
                        {loading ? UI_TEXT.SAVING : UI_TEXT.SAVE_WORKFLOW}
                    </CustomButton>

                    <IconButton onClick={() => dispatch(toggleTheme())} color="inherit">
                        {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
                    </IconButton>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Header;
