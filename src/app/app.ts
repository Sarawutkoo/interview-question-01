import { Component } from '@angular/core';
import { PersonListComponent } from './components/person-list/person-list.component';

@Component({
  selector: 'app-root',
  imports: [PersonListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
