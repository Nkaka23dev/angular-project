import { inject, Injectable } from '@angular/core';
import { Store } from '@ngrx/store';

import { RemoteUpdateApiActions } from '../+state/remote-update.actions';
import { selectAllRemoteUpdate } from '../+state/remote-update.selectors';

@Injectable({ providedIn: 'root' })
export class RemoteUpdateDetailsFacade {
  private readonly store = inject(Store);

  details$ = this.store.select(selectAllRemoteUpdate);

  /**
   * Use the initialization action to perform one
   * or more tasks in your Effects.
   */
  loadDetails(id: string) {
    this.store.dispatch(RemoteUpdateApiActions.loadDetails({ details: id }));
  }
}
