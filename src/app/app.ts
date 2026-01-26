import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Todolist } from './todolist/todolist';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Todolist,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('todolist');
}
