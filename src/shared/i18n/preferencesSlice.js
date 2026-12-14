import { createSlice } from '@reduxjs/toolkit';
import { storage } from '@/shared/lib/tabStorage';

export const preferencesSlice = createSlice({
  name: 'preferences',
  initialState: { language: storage.get('wac-language') === 'ar' ? 'ar' : 'en' },
  reducers: {
    setLanguage: (state, { payload }) => { state.language = payload; },
  },
});
