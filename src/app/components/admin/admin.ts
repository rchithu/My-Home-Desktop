import { Component,inject } from '@angular/core';
import { Master } from '../../services/master';

@Component({
  selector: 'app-admin',
  imports: [],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin {

  masterService = inject(Master);

  constructor(){
    this.masterService.roleBehaviour$.subscribe(res =>{
         console.log(res);
         debugger;
    } )
    this.masterService.roleSubject$.subscribe(res =>{
         console.log(res);
         debugger;
    } )
  }

}
