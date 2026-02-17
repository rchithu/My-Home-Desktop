import { Component, signal ,inject} from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Todolist } from './todolist/todolist';
import { Master } from './services/master';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('My Projects');

 
//   loggedUser : string='';

//   constructor(private masterService : Master){
//     this.readLoggedData();
//     this.masterService.onLogin.subscribe(res =>{
//       this.readLoggedData();
//     } );

   
//   }

//   readLoggedData(){
//  const localData =localStorage.getItem('Credential');

//     if(localData != null)
//     {
//       this.loggedUser= localData;
//     }

//   }
//     onLogoff(){
//       debugger;
//   localStorage.removeItem('Credential');
//   this.readLoggedData();
//   this.loggedUser='';
    
//   }
}
