import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { RemoteUpdateFacade } from '@ottobock/remote-update/domain';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule],
  selector: 'remote-update-feature-remote-update-dashboard',
  templateUrl: './remote-update-dashboard.component.html',
  styleUrls: ['./remote-update-dashboard.component.scss'],
})
export class RemoteUpdateDashboardComponent implements OnInit {
  private remoteUpdateDashboardFacade = inject(RemoteUpdateFacade);

  ngOnInit(): void {
    this.remoteUpdateDashboardFacade.init();
  }
}
