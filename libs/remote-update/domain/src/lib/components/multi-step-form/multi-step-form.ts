import { CommonModule } from '@angular/common';
import { Component, effect, inject } from '@angular/core';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';

import { StepperFormStore } from '../../+state/stepper-form.store';
import { Compatibility } from '../firmware-package/compatibility/compatibility';
import { FileUpload } from '../firmware-package/file-upload/file-upload';
import { ManifestInformation } from '../firmware-package/manifest-information/manifest-information';
import { LeftMenu } from '../left-menu/left-menu';

@Component({
  standalone: true,
  selector: 'remote-update-domain-multi-step-form',
  imports: [
    LeftMenu,
    ReactiveFormsModule,
    FileUpload,
    Compatibility,
    CommonModule,
    FormsModule,
    MatButton,
    ManifestInformation
  ],

  templateUrl: './multi-step-form.html',
  styleUrl: './multi-step-form.css'
})
export class MultiStepForm {
  constructor() {
    effect(() => {
      const section = this.stepperFormStore.currentSection();
      this.currentSection = section;
    });
  }
  private stepperFormStore = inject(StepperFormStore);

  currentSection = 'fileUpload';
  currentForm = new FormGroup({});
  menuItems = [
    { id: 'fileUpload', label: 'File upload' },
    { id: 'manifestInfo', label: 'Manifest information' },
    { id: 'compatibility', label: 'compatibility' },
    { id: 'releaseNote', label: 'Release notes' },
    { id: 'summary', label: 'Summary' }
  ];

  goToSection(section: string) {
    console.log(section, 'print section');
    this.stepperFormStore.setCurrentSection(section);
  }
}
