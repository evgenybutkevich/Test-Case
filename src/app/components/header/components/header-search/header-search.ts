import { Component, output, signal } from '@angular/core';

@Component({
  selector: 'app-header-search',
  styleUrl: './header-search.scss',
  templateUrl: './header-search.html',
})
export class HeaderSearch {
  // Variables
  readonly placeholder = signal<string>('Поиск');

  readonly focus = output<void>();

  // Methods
  focusSearch(): void {
    this.focus.emit();
  }
}
