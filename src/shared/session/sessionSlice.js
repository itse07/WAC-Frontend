import { createSlice } from '@reduxjs/toolkit';
import { apiBase } from '@/shared/api/config';
import { storage } from '@/shared/lib/tabStorage';

const tokenKey = 'wac-session:' + apiBase;
const routeKey = tokenKey + ':route';
const restoredToken = storage.get(tokenKey);
const restoredRoute = restoredToken ? storage.get(routeKey) || crypto.randomUUID() : null;
storage.set(routeKey, restoredRoute);

export const sessionSlice = createSlice({
  name: 'session',
  initialState: { token: restoredToken, route: restoredRoute, expired: false },
  reducers: {
    begin: (_, { payload }) => ({ ...payload, expired: false }),
    end: (_, { payload }) => ({ token: null, route: null, expired: Boolean(payload) }),
  },
});

export function storeSession(token, route = null) {
  storage.set(tokenKey, token);
  storage.set(routeKey, route);
}
