import { provideEffects } from '@ngrx/effects';
import { provideState } from '@ngrx/store';

import { RemoteUpdateEffects } from './+state/remote-update.effects';
import {
  REMOTE_UPDATE_FEATURE_KEY,
  remoteUpdateReducer,
} from './+state/remote-update.reducer';
import { RemoteUpdateDashboardFacade } from './application/remote-update-dashboard.facade';
import { RemoteUpdateDetailsFacade } from './application/remote-update-details.facade';
import { RemoteUpdateFacade } from './application/remote-update.facade';
import { ApiRemoteUpdate } from './infrastructure/services/api-remote-update';
import { API_OPTIONS_TOKEN } from './infrastructure/tokens/shared-tokens';
import { API_OPTIONS } from './infrastructure/types/api-options';

export function provideRemoteUpdateDomain(options: API_OPTIONS) {
  return [
    RemoteUpdateFacade,
    RemoteUpdateDetailsFacade,
    RemoteUpdateDashboardFacade,
    ApiRemoteUpdate,
    {
      provide: API_OPTIONS_TOKEN,
      useValue: options,
    },
    provideState(REMOTE_UPDATE_FEATURE_KEY, remoteUpdateReducer),
    provideEffects(RemoteUpdateEffects),
  ];
}
