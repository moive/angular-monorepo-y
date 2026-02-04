import { Component, input } from '@angular/core';
import { PrimaryDirective } from '../../directives/primary/primary.directive';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-button-ui',
  imports: [PrimaryDirective, CommonModule],
  templateUrl: './button-ui.component.html',
  styleUrl: './button-ui.component.scss',
})
export class ButtonUiComponent {
  isPrimary = input<boolean>(false);

  isRounded = input<boolean>(false);

  get roundedClass() {
    return this.isRounded() ? 'rounded' : '';
  }
}
