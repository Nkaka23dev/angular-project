import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecondaryButton } from './secondarybutton';


describe('TransparentbuttonComponent', () => {
  let component: SecondaryButton;
  let fixture: ComponentFixture<SecondaryButton>;

      beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [SecondaryButton],
      }).compileComponents();
  
      fixture = TestBed.createComponent(SecondaryButton);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
