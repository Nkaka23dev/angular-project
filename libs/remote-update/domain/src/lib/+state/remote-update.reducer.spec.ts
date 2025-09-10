import { Action } from '@ngrx/store';

import * as RemoteUpdateActions from './remote-update.actions';
import { RemoteUpdateEntity } from './remote-update.models';
import {
  RemoteUpdateState,
  initialRemoteUpdateState,
  remoteUpdateReducer
} from './remote-update.reducer';

//TODO:Tests are disabled during setup, should be resumed during implementation
describe.skip('RemoteUpdate Reducer', () => {
  const createRemoteUpdateEntity = (id: string, name = ''): RemoteUpdateEntity => ({
    id,
    name: name || `name-${id}`
  });

  describe('valid RemoteUpdate actions', () => {
    it('loadRemoteUpdateSuccess should return the list of known RemoteUpdate', () => {
      const remoteUpdate = [
        createRemoteUpdateEntity('PRODUCT-AAA'),
        createRemoteUpdateEntity('PRODUCT-zzz')
      ];
      const action = RemoteUpdateActions.loadRemoteUpdateSuccess({
        remoteUpdate
      });

      const result: RemoteUpdateState = remoteUpdateReducer(initialRemoteUpdateState, action);

      expect(result.loaded).toBe(true);
      expect(result.ids.length).toBe(2);
    });
  });

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as Action;

      const result = remoteUpdateReducer(initialRemoteUpdateState, action);

      expect(result).toBe(initialRemoteUpdateState);
    });
  });
});
