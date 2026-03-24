import { Component, HostListener, signal } from '@angular/core';

import { ClickOutside } from '../../directives/click-outside';
import { HeaderAction } from './components/header-action/header-action';
import { HeaderAvatar } from './components/header-avatar/header-avatar';
import { HeaderItem, IHeaderItem } from './components/header-item/header-item';
import { HeaderSearch } from './components/header-search/header-search';
import { HeaderSearchMenu } from './components/header-search-menu/header-search-menu';

@Component({
  imports: [ClickOutside, HeaderAvatar, HeaderItem, HeaderAction, HeaderSearch, HeaderSearchMenu],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  // Variables
  readonly isMobileMenuExpanded = signal<boolean>(false);

  readonly isSearchExpanded = signal<boolean>(false);

  readonly isSearchMenuExpanded = signal<boolean>(false);

  readonly items = signal<IHeaderItem[]>([
    { icon: 'link', text: 'Ссылки' },
    { icon: 'contacts', text: 'Контакты' },
    { icon: 'tag', text: 'Теги' },
    { icon: 'favorites', text: 'Избранное' },
    { icon: 'history', text: 'Посещения' },
  ]);

  // Methods
  collapseMobileMenu(): void {
    this.isMobileMenuExpanded.set(false);
  }

  collapseSearch(): void {
    this.isSearchExpanded.set(false);
    this.isSearchMenuExpanded.set(false);
  }

  expandMobileMenu(): void {
    this.isMobileMenuExpanded.set(true);
  }

  expandSearch(): void {
    this.isSearchExpanded.set(true);
  }

  expandSearchMenu(): void {
    this.isSearchMenuExpanded.set(true);
  }
}
