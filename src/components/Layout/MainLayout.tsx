import React from 'react';
import { Box } from '@mui/material';
import Header from './Header';
import NodeLibrary from '../Sidebar/NodeLibrary';
import WorkflowCanvas from '../Canvas/WorkflowCanvas';
import PropertiesPanel from '../PropertiesPanel/PropertiesPanel';
import { useAppSelector } from '../../store/hooks';

const PANEL_WIDTH = 320;

const MainLayout: React.FC = () => {
    const { selectedNodeId } = useAppSelector((state) => state.workflow);
    const isPropertiesOpen = !!selectedNodeId;

    return (
        <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
            <Header />

            {/* Left Sidebar */}
            <NodeLibrary />

            {/* Main Content Area */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    height: 'calc(100vh - 64px)',
                    mt: '64px',
                    mr: isPropertiesOpen ? `${PANEL_WIDTH}px` : 0,
                    transition: (theme) => theme.transitions.create(['margin', 'width'], {
                        easing: theme.transitions.easing.sharp,
                        duration: theme.transitions.duration.leavingScreen,
                    }),
                    position: 'relative',
                }}
            >
                <WorkflowCanvas />
            </Box>

            {/* Right Sidebar */}
            <PropertiesPanel />
        </Box>
    );
};

export default MainLayout;
