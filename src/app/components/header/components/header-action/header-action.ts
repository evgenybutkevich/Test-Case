import { Component, input } from '@angular/core';

@Component({
  selector: 'app-header-action',
  styleUrl: './header-action.scss',
  templateUrl: './header-action.html',
})
export class HeaderAction {
  // Variables
  readonly icon = input.required<string>();
}
