import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { LogService } from '@ottobock/shared/domain';

import { environment } from '../environments/environment';
@Component({
  imports: [RouterModule, MatButtonModule, MatDividerModule, MatIconModule],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {
  private logService = inject(LogService);
  constructor() {
    this.logService.log('Production mode', environment.production);
    this.logService.log('API URL:', environment.apiUrl);
  }
  newObjec = {
    name: 'eric',
    age: 24
  };

  onNextClicked() {
    alert('Next button clicked');
  }

  onBackClicked() {
    alert('Back button clicked');
  }

  onChooseFilesClicked() {
    alert('Choose Files button clicked');
  }
}
