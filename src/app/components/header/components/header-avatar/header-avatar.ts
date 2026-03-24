import { Component, input } from '@angular/core';

@Component({
  selector: 'app-header-avatar',
  styleUrl: './header-avatar.scss',
  templateUrl: './header-avatar.html',
})
export class HeaderAvatar {
  // Variables
  readonly image = input.required<string>();
}
