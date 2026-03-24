import { Component } from '@angular/core';

import { Header } from './components/header/header';

@Component({
  imports: [Header],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
