import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, of, switchMap } from 'rxjs';

import { ApiRemoteUpdate } from '../infrastructure/services/api-remote-update';

import * as RemoteUpdateActions from './remote-update.actions';

@Injectable()
export class RemoteUpdateEffects {
  private actions$ = inject(Actions);
  private api = inject(ApiRemoteUpdate);

  init$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RemoteUpdateActions.RemoteUpdateApiActions.init),
      switchMap(() =>
        of(
          RemoteUpdateActions.RemoteUpdateApiActions.loadDetailsSuccess({
            details: []
          })
        )
      ),
      catchError(error => {
        console.error('Error', error);
        return of(
          RemoteUpdateActions.RemoteUpdateApiActions.loadDetailsFailure({
            error
          })
        );
      })
    )
  );

  loadDetails$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RemoteUpdateActions.RemoteUpdateApiActions.loadDetails),
      switchMap(() =>
        this.api.getRemoteUpdates().pipe(
          switchMap(data =>
            of(
              RemoteUpdateActions.RemoteUpdateApiActions.loadDetailsSuccess({
                details: data
              })
            )
          ),
          catchError(error =>
            of(
              RemoteUpdateActions.RemoteUpdateApiActions.loadDetailsFailure({
                error
              })
            )
          )
        )
      )
    )
  );
}
