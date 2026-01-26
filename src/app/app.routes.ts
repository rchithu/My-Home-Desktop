import { Routes } from '@angular/router';
import { Todolist } from './todolist/todolist';
import { Notfound } from './components/notfound/notfound';
import { Signals } from './components/signals/signals';

export const routes: Routes = [

    {
  path: '',
  redirectTo: 'todolist',
  pathMatch: 'full'
},


{
    path : 'todolist',
    component : Todolist
},

{
    path : 'signals',
    component : Signals
},

{
  path: '**',
  component: Notfound
}


];
