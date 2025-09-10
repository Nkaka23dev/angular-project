import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'remote-update-domain-base-layout',
  imports: [CommonModule, RouterModule],
  templateUrl: './base-layout.html',
  styleUrl: './base-layout.css'
})
export class BaseLayout {
  title = 'Remote Update Platform';
}
