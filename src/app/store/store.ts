import { configureStore } from '@reduxjs/toolkit';
import searchReducer from './searchSlice';
import propertyReducer from './propertySlice';

export const store = configureStore({
    reducer:{
        search: searchReducer,
        properties: propertyReducer
    }
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;