import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { RemoteUpdateDetailsFacade } from '@ottobock/remote-update/domain';

@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'remote-update-feature-remote-update-details',
  templateUrl: './remote-update-details.component.html',
  styleUrls: ['./remote-update-details.component.scss'],
})
export class RemoteUpdateDetailsComponent implements OnInit {
  private remoteUpdateDetailsFacade = inject(RemoteUpdateDetailsFacade);

  ngOnInit() {
    this.remoteUpdateDetailsFacade.loadDetails('some-id');
  }
}
