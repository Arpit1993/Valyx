import React, { useEffect } from 'react';
import { Drawer, List, ListItem, ListItemText, ListItemIcon, Typography, Divider, Box, CircularProgress, Accordion, AccordionSummary, AccordionDetails, Chip } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import BoltIcon from '@mui/icons-material/Bolt'; // Trigger
import SettingsSuggestIcon from '@mui/icons-material/SettingsSuggest'; // Activity
import AltRouteIcon from '@mui/icons-material/AltRoute'; // Controller

import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchNodesThunk } from '../../store/slices/librarySlice';

const DRAWER_WIDTH = 280;

const NodeLibrary: React.FC = () => {
    const dispatch = useAppDispatch();
    const { nodes, loading } = useAppSelector((state) => state.library);

    useEffect(() => {
        dispatch(fetchNodesThunk());
    }, [dispatch]);

    const onDragStart = (event: React.DragEvent, nodeType: string, nodeName: string) => {
        event.dataTransfer.setData('application/reactflow', JSON.stringify({ type: nodeType, name: nodeName }));
        event.dataTransfer.effectAllowed = 'move';
    };

    const getIcon = (type: string) => {
        switch (type) {
            case 'triggers': return <BoltIcon fontSize="small" color="warning" />;
            case 'controllers': return <AltRouteIcon fontSize="small" color="info" />;
            case 'activities': default: return <SettingsSuggestIcon fontSize="small" color="success" />;
        }
    };

    const renderCategory = (categoryKey: string, categoryData: any) => {
        if (!categoryData || !categoryData.items) return null;

        return (
            <Accordion defaultExpanded key={categoryKey} disableGutters elevation={0} sx={{ '&:before': { display: 'none' } }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ minHeight: 48 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {getIcon(categoryKey)}
                        <Typography variant="subtitle2" sx={{ textTransform: 'capitalize' }}>
                            {categoryKey}
                        </Typography>
                        <Chip label={categoryData.count} size="small" variant="outlined" sx={{ height: 20, fontSize: '0.7rem' }} />
                    </Box>
                </AccordionSummary>
                <AccordionDetails sx={{ p: 0 }}>
                    <List dense>
                        {categoryData.items.map((nodeName: string) => (
                            <ListItem
                                key={nodeName}
                                sx={{
                                    cursor: 'grab',
                                    pl: 4,
                                    borderLeft: '2px solid transparent',
                                    '&:hover': { bgcolor: 'action.hover', borderLeftColor: 'primary.main' }
                                }}
                                draggable
                                onDragStart={(e) => onDragStart(e, categoryKey, nodeName)} // passing categoryKey as rough type mapping
                            >
                                <ListItemIcon sx={{ minWidth: 32 }}>
                                    <DragIndicatorIcon fontSize="small" sx={{ color: 'text.disabled', fontSize: 16 }} />
                                </ListItemIcon>
                                <ListItemText
                                    primary={nodeName}
                                    primaryTypographyProps={{ fontSize: '0.85rem' }}
                                />
                            </ListItem>
                        ))}
                    </List>
                </AccordionDetails>
            </Accordion>
        );
    };

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: DRAWER_WIDTH,
                flexShrink: 0,
                [`& .MuiDrawer-paper`]: { width: DRAWER_WIDTH, boxSizing: 'border-box', top: 64, height: 'calc(100% - 64px)' },
            }}
        >
            <Box sx={{ p: 2 }}>
                <Typography variant="h6" gutterBottom fontSize="1rem" fontWeight={600}>
                    Node Library
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Drag nodes to the canvas
                </Typography>
            </Box>
            <Divider />

            {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
                    <CircularProgress size={24} />
                </Box>
            ) : nodes ? (
                <Box sx={{ overflowY: 'auto' }}>
                    {renderCategory('triggers', nodes.triggers)}
                    {renderCategory('controllers', nodes.controllers)}
                    {renderCategory('activities', nodes.activities)}
                </Box>
            ) : (
                <Box sx={{ p: 2 }}>
                    <Typography variant="body2" color="error">
                        Failed to load nodes.
                    </Typography>
                </Box>
            )}
        </Drawer>
    );
};

export default NodeLibrary;
