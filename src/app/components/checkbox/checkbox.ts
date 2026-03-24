import { Component, input } from '@angular/core';

@Component({
  selector: 'app-checkbox',
  styleUrl: './checkbox.scss',
  templateUrl: './checkbox.html',
})
export class Checkbox {
  readonly label = input<string>();
}
