import { Component, input } from '@angular/core';

export interface IHeaderItem {
  icon: string;
  text: string;
}

@Component({
  selector: 'app-header-item',
  styleUrl: './header-item.scss',
  templateUrl: './header-item.html',
})
export class HeaderItem {
  // Variables
  readonly item = input.required<IHeaderItem>();
}
