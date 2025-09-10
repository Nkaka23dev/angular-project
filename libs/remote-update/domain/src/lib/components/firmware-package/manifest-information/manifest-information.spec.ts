import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManifestInformation } from './manifest-information';

describe('ManifestInformation', () => {
  let component: ManifestInformation;
  let fixture: ComponentFixture<ManifestInformation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManifestInformation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManifestInformation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
