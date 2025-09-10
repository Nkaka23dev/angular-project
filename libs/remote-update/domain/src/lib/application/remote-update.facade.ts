import { Injectable, inject } from '@angular/core';
import { select, Store } from '@ngrx/store';

import * as RemoteUpdateActions from '../+state/remote-update.actions';
import * as RemoteUpdateSelectors from '../+state/remote-update.selectors';

@Injectable()
export class RemoteUpdateFacade {
  private readonly store = inject(Store);

  /**
   * Combine pieces of state using createSelector,
   * and expose them as observables through the facade.
   */
  loaded$ = this.store.pipe(
    select(RemoteUpdateSelectors.selectRemoteUpdateLoaded)
  );
  allRemoteUpdate$ = this.store.pipe(
    select(RemoteUpdateSelectors.selectAllRemoteUpdate)
  );
  selectedRemoteUpdate$ = this.store.pipe(
    select(RemoteUpdateSelectors.selectEntity)
  );

  /**
   * Use the initialization action to perform one
   * or more tasks in your Effects.
   */
  init() {
    this.store.dispatch(RemoteUpdateActions.RemoteUpdateApiActions.init());
  }
}
