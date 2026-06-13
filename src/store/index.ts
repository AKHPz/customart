import { configureStore } from '@reduxjs/toolkit';
import artworkReducer from './slices/artworkSlice';
import artistReducer from './slices/artistSlice';

export const store = configureStore({
  reducer: {
    artwork: artworkReducer,
    artist: artistReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;