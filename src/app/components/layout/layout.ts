import { Component,inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { Master } from '../../services/master';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet,RouterModule],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {

    router =inject(Router);
    masterService = inject(Master);
   
   loggedUser : string='';

   onRoleChanges(event:any){
    debugger;
    this.masterService.roleBehaviour$.next(event.target.value);
    this.masterService.roleSubject$.next(event.target.value);
    debugger;

   }

  //  Another two ways for above  using ng Model and Reactive Form
  // masterService = inject(Master);

  // roleControl = new FormControl('');

  // constructor() {

  //   this.roleControl.valueChanges.subscribe(role => {

  //     if (!role) return;

  //     this.masterService.roleBehaviour$.next(role);
  //     this.masterService.roleSubject$.next(role);

  //   });

  // }
  //  NgModel way 
  //  selectedRole = '';

  // onRoleChange(role: string) {

  //   this.masterService.roleBehaviour$.next(role);
  //   this.masterService.roleSubject$.next(role);

  // }
  constructor(){
    this.readLoggedData();
    this.masterService.onLogin.subscribe(res =>{
      this.readLoggedData();
    } );

   
  }

  readLoggedData(){
 const localData =localStorage.getItem('Credential');

    if(localData != null)
    {
      this.loggedUser= localData;
    }

  }
    onLogoff(){
      
  localStorage.removeItem('Credential');
  this.readLoggedData();
  this.loggedUser='';
  this.router.navigateByUrl('/apilogin')
    
  }
  //  constructor(private router: Router) {}

  // onLogout(){
  //   debugger;

  //    this.router.navigateByUrl('/login');

  // }

}

