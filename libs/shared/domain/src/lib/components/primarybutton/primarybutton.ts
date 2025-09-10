import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'shared-domain-primarybutton',
  templateUrl: './primarybutton.html',
  imports: [CommonModule],
})
export class PrimaryButton {
  @Input() text = '';
  @Input() icon?: string;
  @Output() clicked = new EventEmitter<void>();

 handleButtonClick() {
    this.clicked.emit();
  }
}
