import React, { useEffect } from 'react';
import { Drawer, Box, Typography, Divider, CircularProgress, Alert } from '@mui/material';
import { useForm, FormProvider } from 'react-hook-form';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchNodeDetailsThunk } from '../../store/slices/librarySlice';
import { updateNodeParams, selectNode } from '../../store/slices/workflowSlice';
import ParamField from './ParamField'; // We will create this
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';

const PANEL_WIDTH = 320;

const PropertiesPanel: React.FC = () => {
    const dispatch = useAppDispatch();
    const { selectedNodeId, nodes } = useAppSelector((state) => state.workflow);
    const { nodeDetailsCache } = useAppSelector((state) => state.library);

    // Find selected node
    const selectedNode = selectedNodeId ? nodes.find((n) => n.id === selectedNodeId) : null;
    const nodeName = selectedNode?.data?.label;

    // Fetch details if missing
    useEffect(() => {
        if (selectedNode && nodeName && !nodeDetailsCache[nodeName]) {
            dispatch(fetchNodeDetailsThunk(nodeName));
        }
    }, [selectedNode, nodeName, nodeDetailsCache, dispatch]);

    const definition = nodeName ? nodeDetailsCache[nodeName] : null;

    // Form handling
    const methods = useForm({ mode: 'onBlur' });
    const { reset, watch } = methods;

    // Sync form with selected node data
    useEffect(() => {
        if (selectedNode) {
            reset(selectedNode.data.params || {});
        }
    }, [selectedNodeId, reset]); // Only reset when selection changes

    // Auto-save on change? Or explicit save?
    // Usually auto-save to Redux state is better for smooth UX.
    // We can watch for changes and debounce dispatch.
    useEffect(() => {
        if (!selectedNodeId) return;
        const subscription = watch((value) => {
            dispatch(updateNodeParams({ nodeId: selectedNodeId, params: value }));
        });
        return () => subscription.unsubscribe();
    }, [watch, selectedNodeId, dispatch]);

    if (!selectedNodeId) {
        return null; // Or return a "No selection" placeholder if we want it always visible
        // But usually it's conditional. We'll make it a permanent drawer but closed if no selection?
        // Let's stick to "Only visible when selected" pattern by rendering Drawer anchored right.
    }

    return (
        <Drawer
            variant="persistent"
            anchor="right"
            open={!!selectedNodeId}
            sx={{
                width: PANEL_WIDTH,
                flexShrink: 0,
                [`& .MuiDrawer-paper`]: { width: PANEL_WIDTH, boxSizing: 'border-box', top: 64, height: 'calc(100% - 64px)' },
            }}
        >
            <Box sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography variant="h6" fontSize="1rem">
                    Properties
                </Typography>
                <IconButton onClick={() => dispatch(selectNode(null))} size="small">
                    <CloseIcon />
                </IconButton>
            </Box>
            <Divider />

            <Box sx={{ p: 2, overflowY: 'auto' }}>
                {selectedNode ? (
                    <>
                        <Box sx={{ mb: 3 }}>
                            <Typography variant="overline" color="text.secondary">Node Type</Typography>
                            <Typography variant="body1" fontWeight={500}>{nodeName}</Typography>
                            <Typography variant="caption" color="text.secondary">ID: {selectedNode.id}</Typography>
                        </Box>

                        {!definition ? (
                            <Box sx={{ display: 'flex', justifyContent: 'center' }}><CircularProgress size={20} /></Box>
                        ) : (
                            <FormProvider {...methods}>
                                <form>
                                    {Object.keys(definition.params || {}).length === 0 ? (
                                        <Typography variant="body2" color="text.secondary">No parameters configuration needed.</Typography>
                                    ) : (
                                        Object.entries(definition.params).map(([key, paramDef]) => (
                                            <ParamField key={key} name={key} definition={paramDef} />
                                        ))
                                    )}
                                </form>
                            </FormProvider>
                        )}
                    </>
                ) : (
                    <Alert severity="warning">Node not found</Alert>
                )}
            </Box>
        </Drawer>
    );
};

export default PropertiesPanel;
