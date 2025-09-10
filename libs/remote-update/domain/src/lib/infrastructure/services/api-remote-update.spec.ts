import { TestBed } from '@angular/core/testing';

import { ApiRemoteUpdate } from './api-remote-update';

//TODO:tests are disabled during setup, should be resumed during implementation
describe.skip('ApiRemoteUpdate', () => {
  let service: ApiRemoteUpdate;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApiRemoteUpdate);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
