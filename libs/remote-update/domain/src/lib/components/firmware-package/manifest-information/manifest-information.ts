import { Component, Input } from '@angular/core';

@Component({
  selector: 'remote-update-domain-manifest-information',
  imports: [],
  templateUrl: './manifest-information.html',
  styleUrl: './manifest-information.css'
})
export class ManifestInformation {
  @Input() currentSection!: string;
}
