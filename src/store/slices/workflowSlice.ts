import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';

import { type Node, type Edge, type NodeChange, type EdgeChange, applyNodeChanges, applyEdgeChanges, type Connection, addEdge } from 'reactflow';

import { fetchWorkflow, updateWorkflow } from '../../data/api';
import type { WorkflowResponse, WorkflowDefinition } from '../../types/interfaces/apiInterfaces';

import { v4 as uuidv4 } from 'uuid';

// Thunks
export const loadWorkflowThunk = createAsyncThunk(
    'workflow/load',
    async (id: string) => {
        const response = await fetchWorkflow(id);
        return response as WorkflowResponse;
    }
);

export const saveWorkflowThunk = createAsyncThunk(
    'workflow/save',
    async (_, { getState }) => {
        const state = getState() as any; // Typed in store setup
        const { workflowId, nodes, edges } = state.workflow;

        // Transform React Flow nodes back to API format
        const apiNodes: Record<string, any> = {};
        nodes.forEach((node: Node) => {
            apiNodes[node.id] = {
                nodeId: node.id,
                nodeType: node.type,
                nodeName: node.data.label,
                nodeParams: node.data.params || {},
                position: node.position
            };
        });

        const apiEdges = edges.map((edge: Edge) => ({
            edgeName: edge.id,
            fromNodeId: edge.source,
            toNodeId: edge.target,
        }));

        const payload: Partial<WorkflowDefinition> = {
            // workflowName, // Removed as per new JSON
            nodes: apiNodes as any, // Cast to avoid partial match issues temporarily
            edges: apiEdges as any,
        };

        const response = await updateWorkflow(workflowId, payload);
        return response;
    }
);

interface WorkflowState {
    workflowId: string;
    workflowName: string;
    nodes: Node[];
    edges: Edge[];
    selectedNodeId: string | null;
    loading: boolean;
    error: string | null;
}

const initialState: WorkflowState = {
    workflowId: 'twflow_b210db0a85', // Default or from URL
    workflowName: 'New Workflow',
    nodes: [],
    edges: [],
    selectedNodeId: null,
    loading: false,
    error: null,
};

const workflowSlice = createSlice({
    name: 'workflow',
    initialState,
    reducers: {
        setNodes: (state, action: PayloadAction<Node[]>) => {
            state.nodes = action.payload;
        },
        setEdges: (state, action: PayloadAction<Edge[]>) => {
            state.edges = action.payload;
        },
        onNodesChange: (state, action: PayloadAction<NodeChange[]>) => {
            state.nodes = applyNodeChanges(action.payload, state.nodes);
        },
        onEdgesChange: (state, action: PayloadAction<EdgeChange[]>) => {
            state.edges = applyEdgeChanges(action.payload, state.edges);
        },
        onConnect: (state, action: PayloadAction<Connection>) => {
            state.edges = addEdge(action.payload, state.edges);
        },
        addNode: (state, action: PayloadAction<{ type: string; name: string; position: { x: number; y: number } }>) => {
            const { type, name, position } = action.payload;
            const newNode: Node = {
                id: uuidv4(),
                type: type, // 'activity', 'trigger', 'controller'
                position,
                data: { label: name, params: {} },
            };
            state.nodes.push(newNode);
        },
        selectNode: (state, action: PayloadAction<string | null>) => {
            state.selectedNodeId = action.payload;
        },
        updateNodeParams: (state, action: PayloadAction<{ nodeId: string; params: any }>) => {
            const node = state.nodes.find((n) => n.id === action.payload.nodeId);
            if (node) {
                node.data.params = { ...node.data.params, ...action.payload.params };
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loadWorkflowThunk.fulfilled, (state, action) => {
                const { workflowId, definition } = action.payload;
                state.workflowId = workflowId;
                // state.workflowName = definition.workflowName; // Not in new JSON

                // Convert Dictionary to Array and Auto-Layout
                const nodesList = Object.values(definition.nodes);

                // Simple auto-layout: Grid or Stagger
                // Since we don't have dagre, let's just stagger them for visibility
                state.nodes = nodesList.map((n, index) => ({
                    id: n.nodeId,
                    type: n.nodeType,
                    // If backend sends position, use it, else default
                    position: n.position || { x: (index % 5) * 250, y: Math.floor(index / 5) * 150 },
                    data: {
                        label: n.nodeName,
                        params: n.nodeParams || n.params || {}
                    },
                }));

                state.edges = definition.edges.map((e) => ({
                    id: e.edgeName || `${e.fromNodeId}-${e.toNodeId}`,
                    source: e.fromNodeId,
                    target: e.toNodeId,
                    type: 'default'
                }));
            })
            .addCase(saveWorkflowThunk.fulfilled, () => {

                // Handle success notification via middleware or UI
            });
    },
});

export const { setNodes, setEdges, onNodesChange, onEdgesChange, onConnect, addNode, selectNode, updateNodeParams } = workflowSlice.actions;
export default workflowSlice.reducer;
