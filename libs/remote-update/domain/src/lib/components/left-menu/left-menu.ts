import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatRadioModule } from '@angular/material/radio';

@Component({
  standalone: true,
  selector: 'remote-update-domain-left-menu',
  imports: [CommonModule, MatRadioModule],
  templateUrl: './left-menu.html',
  styleUrl: './left-menu.css'
})
export class LeftMenu implements OnInit {
  ngOnInit(): void {
    this.logData();
  }
  logData() {
    console.log('Logging data:', this.items);
  }
  @Input() items: { id: string; label: string }[] = [];
  @Input() currentSection!: string;
  @Output() selectSection = new EventEmitter<string>();

  navigate(section: string) {
    this.selectSection.emit(section);
  }
}
