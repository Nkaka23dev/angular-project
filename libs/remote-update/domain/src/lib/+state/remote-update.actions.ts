import { createAction, createActionGroup, emptyProps, props } from '@ngrx/store';

import { RemoteUpdateEntity } from './remote-update.models';

export const RemoteUpdateApiActions = createActionGroup({
  source: 'RemoteUpdate/API',
  events: {
    init: emptyProps(),

    'Load Details': props<{ details: unknown }>(),
    'Load Details Success': props<{ details: unknown }>(),
    'Load Details Failure': props<{ error: unknown }>()
  }
});
export const loadRemoteUpdateSuccess = createAction(
  '[RemoteUpdate/API] Load Remote Update Success',
  props<{ remoteUpdate: RemoteUpdateEntity[] }>()
);

export const initRemoteUpdate = createAction('[RemoteUpdate] Init Remote Update');
