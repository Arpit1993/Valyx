import { configureStore } from '@reduxjs/toolkit';
import appReducer from '../slices/appSlice';
import libraryReducer from '../slices/librarySlice';
import workflowReducer from '../slices/workflowSlice';

export const store = configureStore({
    reducer: {
        app: appReducer,
        library: libraryReducer,
        workflow: workflowReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false, // React Flow nodes can be non-serializable if not careful, but we are clean. Disabling just in case for large graphs or simple dev.
        }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
