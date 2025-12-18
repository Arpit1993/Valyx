import React, { useCallback, useRef } from 'react';

import ReactFlow, {
    Background,
    Controls,
    MiniMap,
    ReactFlowProvider,
    useReactFlow,
    type Connection,
    type NodeChange,
    type EdgeChange,
    BackgroundVariant
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useTheme, Box } from '@mui/material';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    selectNode,
    loadWorkflowThunk
} from '../../store/slices/workflowSlice';

import CustomNode from './CustomNode';

const nodeTypes = {
    trigger: CustomNode,
    activity: CustomNode,
    controller: CustomNode,
    default: CustomNode,
};

const WorkflowCanvasContent: React.FC = () => {
    const reactFlowWrapper = useRef<HTMLDivElement>(null);
    const theme = useTheme();
    const dispatch = useAppDispatch();
    const { nodes, edges } = useAppSelector((state) => state.workflow);
    const { project } = useReactFlow();

    // Load default workflow on mount
    React.useEffect(() => {
        dispatch(loadWorkflowThunk('twflow_b210db0a85'));
    }, [dispatch]);


    const handleNodesChange = useCallback((changes: NodeChange[]) => {
        dispatch(onNodesChange(changes));
    }, [dispatch]);

    const handleEdgesChange = useCallback((changes: EdgeChange[]) => {
        dispatch(onEdgesChange(changes));
    }, [dispatch]);

    const handleConnect = useCallback((connection: Connection) => {
        dispatch(onConnect(connection));
    }, [dispatch]);

    const onDragOver = useCallback((event: React.DragEvent) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const onDrop = useCallback((event: React.DragEvent) => {
        event.preventDefault();

        if (!reactFlowWrapper.current) return;

        const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
        const data = event.dataTransfer.getData('application/reactflow');

        if (!data) return;

        const { type, name } = JSON.parse(data);

        const position = project({
            x: event.clientX - reactFlowBounds.left,
            y: event.clientY - reactFlowBounds.top,
        });

        dispatch(addNode({ type, name, position }));
    }, [dispatch, project]);

    const onNodeClick = useCallback((_: React.MouseEvent, node: any) => {
        dispatch(selectNode(node.id));
    }, [dispatch]);

    const onPaneClick = useCallback(() => {
        dispatch(selectNode(null));
    }, [dispatch]);

    return (
        <Box
            ref={reactFlowWrapper}
            sx={{ width: '100%', height: '100%', bgcolor: 'background.default' }}
        >
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={handleNodesChange}
                onEdgesChange={handleEdgesChange}
                onConnect={handleConnect}
                onNodeClick={onNodeClick}
                onPaneClick={onPaneClick}
                onDragOver={onDragOver}
                onDrop={onDrop}
                nodeTypes={nodeTypes}
                fitView
            >
                <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
                <Controls
                    style={{
                        borderRadius: 8,
                        boxShadow: theme.shadows[2],
                        backgroundColor: theme.palette.background.paper,
                        fill: theme.palette.text.primary,
                        border: 'none'
                    }}
                />
                <MiniMap
                    style={{ borderRadius: 8, overflow: 'hidden' }}
                    nodeColor={(node) => {
                        switch (node.type) {
                            case 'trigger': return theme.palette.warning.main;
                            case 'controller': return theme.palette.info.main;
                            default: return theme.palette.primary.main;
                        }
                    }}
                />
            </ReactFlow>
        </Box>
    );
};

const WorkflowCanvas: React.FC = () => {
    return (
        <ReactFlowProvider>
            <WorkflowCanvasContent />
        </ReactFlowProvider>
    );
};

export default WorkflowCanvas;
