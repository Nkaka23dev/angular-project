import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'shared-domain-secondarybutton',
  templateUrl: './secondarybutton.html',
})
export class SecondaryButton{

  @Input() text = '';
  @Input() icon?: string;
  @Output() clicked = new EventEmitter<void>();

 handleButtonClick() {
    this.clicked.emit();
  }
}
