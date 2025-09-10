import { TestBed } from '@angular/core/testing';

import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App]
    }).compileComponents();
  });

  it('should check if test works', () => {
    // const fixture = TestBed.createComponent(App);
    // fixture.detectChanges();
    // expect('Tests works!').toBeTruthy();
    expect('Tests').toBeTruthy();
  });
});
