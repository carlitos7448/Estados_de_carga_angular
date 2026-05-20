import { Component, signal } from '@angular/core';
import { Estados } from './components/estados/estados';

@Component({
  selector: 'app-root',
  imports: [Estados],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

}


