import { createFeatureSelector, createSelector } from '@ngrx/store';

import {
  REMOTE_UPDATE_FEATURE_KEY,
  RemoteUpdateState,
  remoteUpdateAdapter,
} from './remote-update.reducer';

// Lookup the 'RemoteUpdate' feature state managed by NgRx
export const selectRemoteUpdateState = createFeatureSelector<RemoteUpdateState>(
  REMOTE_UPDATE_FEATURE_KEY
);

const { selectAll, selectEntities } = remoteUpdateAdapter.getSelectors();

export const selectRemoteUpdateLoaded = createSelector(
  selectRemoteUpdateState,
  (state: RemoteUpdateState) => state.loaded
);

export const selectRemoteUpdateError = createSelector(
  selectRemoteUpdateState,
  (state: RemoteUpdateState) => state.error
);

export const selectAllRemoteUpdate = createSelector(
  selectRemoteUpdateState,
  (state: RemoteUpdateState) => selectAll(state)
);

export const selectRemoteUpdateEntities = createSelector(
  selectRemoteUpdateState,
  (state: RemoteUpdateState) => selectEntities(state)
);

export const selectSelectedId = createSelector(
  selectRemoteUpdateState,
  (state: RemoteUpdateState) => state.selectedId
);

export const selectEntity = createSelector(
  selectRemoteUpdateEntities,
  selectSelectedId,
  (entities, selectedId) => (selectedId ? entities[selectedId] : undefined)
);
