import { configureStore } from '@reduxjs/toolkit';
import { api } from '@/shared/api/client';
import { sessionSlice } from '@/shared/session/sessionSlice';
import { preferencesSlice } from '@/shared/i18n/preferencesSlice';

export const store = configureStore({
  reducer: { session: sessionSlice.reducer, preferences: preferencesSlice.reducer, [api.reducerPath]: api.reducer },
  middleware: defaults => defaults().concat(api.middleware),
});
