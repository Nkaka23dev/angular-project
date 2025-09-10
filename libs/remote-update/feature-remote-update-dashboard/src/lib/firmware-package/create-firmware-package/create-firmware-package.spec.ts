import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateFirmwarePackage } from './create-firmware-package';

describe('CreateFirmwarePackage', () => {
  let component: CreateFirmwarePackage;
  let fixture: ComponentFixture<CreateFirmwarePackage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateFirmwarePackage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateFirmwarePackage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
