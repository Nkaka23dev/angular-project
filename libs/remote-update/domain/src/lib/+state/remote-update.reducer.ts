import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action } from '@ngrx/store';

import * as RemoteUpdateActions from './remote-update.actions';
import { RemoteUpdateEntity } from './remote-update.models';

export const REMOTE_UPDATE_FEATURE_KEY = 'remoteUpdate';

export interface RemoteUpdateState extends EntityState<RemoteUpdateEntity> {
  selectedId?: string | number; // which RemoteUpdate record has been selected
  loaded: boolean; // has the RemoteUpdate list been loaded
  error?: string | null; // last known error (if any)
}

export interface RemoteUpdatePartialState {
  readonly [REMOTE_UPDATE_FEATURE_KEY]: RemoteUpdateState;
}

export const remoteUpdateAdapter: EntityAdapter<RemoteUpdateEntity> =
  createEntityAdapter<RemoteUpdateEntity>();

export const initialRemoteUpdateState: RemoteUpdateState =
  remoteUpdateAdapter.getInitialState({
    // set initial required properties
    loaded: false,
  });

const reducer = createReducer(
  initialRemoteUpdateState,
  on(RemoteUpdateActions.RemoteUpdateApiActions.init, (state) => ({
    ...state,
    loaded: false,
    error: null,
  })),
  // on(RemoteUpdateActions.RemoteUpdateApiActions.loadDetailsSuccess, (state, { details }) =>
  //   remoteUpdateAdapter.setAll(details, { ...state, loaded: true })
  // ),
  // on(RemoteUpdateActions.RemoteUpdateApiActions.loadDetailsFailure, (state, { error }) => ({
  //   ...state,
  //   error,
  // }))
);

export function remoteUpdateReducer(
  state: RemoteUpdateState | undefined,
  action: Action
) {
  return reducer(state, action);
}
