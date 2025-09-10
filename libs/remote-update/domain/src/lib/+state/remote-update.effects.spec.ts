import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { provideMockStore } from '@ngrx/store/testing';
import { hot } from 'jasmine-marbles';
import { Observable } from 'rxjs';

import * as RemoteUpdateActions from './remote-update.actions';
import { RemoteUpdateEffects } from './remote-update.effects';

//TODO:Tests are disabled during setup, should be resumed during implementation
describe.skip('RemoteUpdateEffects', () => {
  let actions: Observable<Action>;
  let effects: RemoteUpdateEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [],
      providers: [RemoteUpdateEffects, provideMockActions(() => actions), provideMockStore()]
    });

    effects = TestBed.inject(RemoteUpdateEffects);
  });

  describe('init$', () => {
    it('should work', () => {
      actions = hot('-a-|', { a: RemoteUpdateActions.initRemoteUpdate() });

      const expected = hot('-a-|', {
        a: RemoteUpdateActions.loadRemoteUpdateSuccess({ remoteUpdate: [] })
      });

      expect(effects.init$).toBeObservable(expected);
    });
  });
});
