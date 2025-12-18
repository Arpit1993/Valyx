import { createSlice, type PayloadAction } from '@reduxjs/toolkit';


interface AppState {
    mode: 'light' | 'dark';
    isSidebarOpen: boolean;
}

const initialState: AppState = {
    mode: 'light',
    isSidebarOpen: true,
};

const appSlice = createSlice({
    name: 'app',
    initialState,
    reducers: {
        toggleTheme: (state) => {
            state.mode = state.mode === 'light' ? 'dark' : 'light';
        },
        setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
            state.mode = action.payload;
        },
        toggleSidebar: (state) => {
            state.isSidebarOpen = !state.isSidebarOpen;
        },
    },
});

export const { toggleTheme, setTheme, toggleSidebar } = appSlice.actions;
export default appSlice.reducer;
