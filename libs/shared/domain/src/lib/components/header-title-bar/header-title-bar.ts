import { Component, Input } from '@angular/core';

@Component({
  selector: 'shared-domain-header-title-bar',
  templateUrl: './header-title-bar.html',
})
export class HeaderTitleBar  {
  @Input() title = '';
  @Input() subtitle?: string;
}
