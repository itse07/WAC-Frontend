import { api, resetRequests } from '@/shared/api/client';
import { keyPattern } from '@/shared/lib/identifiers';
import { can } from '@/shared/session/permissions';
import { sessionSlice, storeSession } from '@/shared/session/sessionSlice';
import { registrationKeyFromHash } from '@/features/registration/registrationLink';

export function startSession(dispatch, token, account) {
  resetRequests(dispatch);
  const route = crypto.randomUUID();
  const code = registrationKeyFromHash(location.hash);
  const destination = keyPattern.test(code) && can(account, 'enrollments:online') ? '/registration/' + code : '/overview';
  history.replaceState({ wacRoute: route }, '', '#' + destination);
  storeSession(token, route);
  // The login response is already authenticated. A tab reload still validates the token with /auth/me.
  if (Array.isArray(account?.permissions)) {
    dispatch(api.util.upsertQueryEntries([{ endpointName: 'session', arg: undefined, value: account }]));
  }
  dispatch(sessionSlice.actions.begin({ token, route }));
}
