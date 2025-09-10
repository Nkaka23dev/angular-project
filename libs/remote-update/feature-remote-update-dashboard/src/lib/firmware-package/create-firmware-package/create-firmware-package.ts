import { Component } from '@angular/core';
import { MultiStepForm } from '@ottobock/remote-update/domain';

@Component({
  selector: 'remote-update-feature-remote-update-dashboard-create-firmware-package',
  imports: [MultiStepForm],
  templateUrl: './create-firmware-package.html',
  styleUrl: './create-firmware-package.css'
})
export class CreateFirmwarePackage {}
