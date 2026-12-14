import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { apiBase } from '@/shared/api/config';
import { sessionSlice, storeSession } from '@/shared/session/sessionSlice';
import { invalidate } from '@/shared/api/invalidation';

const request = fetchBaseQuery({
  baseUrl: apiBase,
  cache: 'no-store',
  timeout: 20000,
  prepareHeaders(headers, { getState, endpoint, arg }) {
    const token = getState().session.token;
    if (token && endpoint !== 'login' && !arg?.public) headers.set('Authorization', 'Bearer ' + token);
    headers.set('Accept', 'application/json');
    return headers;
  },
});

export function resetRequests(dispatch) {
  const running = [...dispatch(api.util.getRunningQueriesThunk()), ...dispatch(api.util.getRunningMutationsThunk())];
  for (const operation of running) operation.abort();
  dispatch(api.util.resetApiState());
}

export function endSession(dispatch, expired = false) {
  storeSession(null);
  history.replaceState(null, '', '#/');
  dispatch(sessionSlice.actions.end(expired));
  resetRequests(dispatch);
}

export const api = createApi({
  reducerPath: 'wacApi',
  baseQuery: async (args, context, extra) => {
    const token = context.getState().session.token;
    const result = await request(args, context, extra);
    if (context.getState().session.token !== token) return { error: { status: 'STALE_SESSION' } };
    if (!args.public && token && result.error?.status === 401) {
      endSession(context.dispatch, true);
    }
    if (result.data?.success) return { data: result.data.data };
    return result.error ? { error: result.error } : { error: { status: 'PARSING_ERROR' } };
  },
  tagTypes: ['Record'],
  keepUnusedDataFor: 90,
  refetchOnMountOrArgChange: 45,
  endpoints: builder => ({
    session: builder.query({ query: () => ({ url: '/auth/me' }) }),
    login: builder.mutation({
      query: body => ({ url: '/auth/login', method: 'POST', body, public: true }),
    }),
    read: builder.query({
      query: ({ path, params, public: publicRequest }) => ({ url: path, params, public: publicRequest }),
      providesTags: (_data, _error, { tag }) => tag ? [{ type: 'Record', id: tag }] : [],
    }),
    write: builder.mutation({
      query: ({ path, method = 'POST', body = {} }) => ({ url: path, method, body }),
      invalidatesTags: (_data, error, { tag }) => {
        if (error || !tag) return [];
        return [...new Set([tag, ...(invalidate[tag] || []), 'dashboard', 'audit'])].map(id => ({ type: 'Record', id }));
      },
    }),
  }),
});
