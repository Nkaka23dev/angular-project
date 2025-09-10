
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderTitleBar } from './header-title-bar';

describe('HeaderTitleBarComponent', () => {
  let component: HeaderTitleBar;
  let fixture: ComponentFixture<HeaderTitleBar>;


      beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [HeaderTitleBar],
      }).compileComponents();
  
      fixture = TestBed.createComponent(HeaderTitleBar);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
