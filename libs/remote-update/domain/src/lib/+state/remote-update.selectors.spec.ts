import { RemoteUpdateEntity } from './remote-update.models';
import {
  initialRemoteUpdateState,
  remoteUpdateAdapter,
  RemoteUpdatePartialState
} from './remote-update.reducer';
import * as RemoteUpdateSelectors from './remote-update.selectors';

//TODO:tests are disabled during setup, should be resumed during implementation
describe.skip('RemoteUpdate Selectors', () => {
  const ERROR_MSG = 'No Error Available';
  const getRemoteUpdateId = (it: RemoteUpdateEntity) => it.id;
  const createRemoteUpdateEntity = (id: string, name = '') =>
    ({
      id,
      name: name || `name-${id}`
    } as RemoteUpdateEntity);

  let state: RemoteUpdatePartialState;

  beforeEach(() => {
    state = {
      remoteUpdate: remoteUpdateAdapter.setAll(
        [
          createRemoteUpdateEntity('PRODUCT-AAA'),
          createRemoteUpdateEntity('PRODUCT-BBB'),
          createRemoteUpdateEntity('PRODUCT-CCC')
        ],
        {
          ...initialRemoteUpdateState,
          selectedId: 'PRODUCT-BBB',
          error: ERROR_MSG,
          loaded: true
        }
      )
    };
  });

  describe('RemoteUpdate Selectors', () => {
    it('selectAllRemoteUpdate() should return the list of RemoteUpdate', () => {
      const results = RemoteUpdateSelectors.selectAllRemoteUpdate(state);
      const selId = getRemoteUpdateId(results[1]);

      expect(results.length).toBe(3);
      expect(selId).toBe('PRODUCT-BBB');
    });

    it('selectEntity() should return the selected Entity', () => {
      const result = RemoteUpdateSelectors.selectEntity(state) as RemoteUpdateEntity;
      const selId = getRemoteUpdateId(result);

      expect(selId).toBe('PRODUCT-BBB');
    });

    it('selectRemoteUpdateLoaded() should return the current "loaded" status', () => {
      const result = RemoteUpdateSelectors.selectRemoteUpdateLoaded(state);

      expect(result).toBe(true);
    });

    it('selectRemoteUpdateError() should return the current "error" state', () => {
      const result = RemoteUpdateSelectors.selectRemoteUpdateError(state);

      expect(result).toBe(ERROR_MSG);
    });
  });
});
