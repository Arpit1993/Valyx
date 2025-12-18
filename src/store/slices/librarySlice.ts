import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import { fetchAvailableNodes, fetchNodeDetails } from '../../data/api';
import type { AvailableNodesResponse, NodeDetails } from '../../types/interfaces/apiInterfaces';


// Thunks
export const fetchNodesThunk = createAsyncThunk(
    'library/fetchNodes',
    async () => {
        const response = await fetchAvailableNodes();
        return response as AvailableNodesResponse;
    }
);

export const fetchNodeDetailsThunk = createAsyncThunk(
    'library/fetchNodeDetails',
    async (nodeName: string) => {
        const response = await fetchNodeDetails(nodeName);
        return response as NodeDetails;
    }
);

interface LibraryState {
    nodes: AvailableNodesResponse | null;
    nodeDetailsCache: Record<string, NodeDetails>; // Cache by nodeName
    loading: boolean;
    error: string | null;
}

const initialState: LibraryState = {
    nodes: null,
    nodeDetailsCache: {},
    loading: false,
    error: null,
};

const librarySlice = createSlice({
    name: 'library',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchNodesThunk.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchNodesThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.nodes = action.payload;
            })
            .addCase(fetchNodesThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch nodes';
            })
            .addCase(fetchNodeDetailsThunk.fulfilled, (state, action) => {
                state.nodeDetailsCache[action.payload.name] = action.payload;
            });
    },
});

export default librarySlice.reducer;
