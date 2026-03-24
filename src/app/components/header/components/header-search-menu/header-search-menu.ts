import { Component, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

import { Checkbox } from '../../../checkbox/checkbox';

@Component({
  imports: [Checkbox, NgTemplateOutlet],
  selector: 'app-header-search-menu',
  styleUrl: './header-search-menu.scss',
  templateUrl: './header-search-menu.html',
})
export class HeaderSearchMenu {
  // Variables
  readonly authorItems = signal<string[]>(['Я участник', 'Строгий поиск', 'В заголовках']);

  readonly authorPlaceholder = signal<string>('Имя или должность');

  readonly constraintItems = signal<string[]>(['Теги', 'Просьбы', 'Контакты']);

  readonly historyItems = signal<string[]>([
    'закрепить теги',
    'кнопка',
    'приложение',
    'форма',
    'текстовое поле',
    'выпадающий список',
    'чекбокс',
    'популярное',
  ]);

  readonly historyTitle = signal<string>('История');
}
