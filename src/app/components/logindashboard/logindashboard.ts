import { HttpClient } from '@angular/common/http';
import { Component,inject } from '@angular/core';

@Component({
  selector: 'app-logindashboard',
  imports: [],
  templateUrl: './logindashboard.html',
  styleUrl: './logindashboard.css',
})
export class Logindashboard {

http= inject(HttpClient);

constructor(){
  this.getUsers();

}

 getUsers(){
  this.http.get('https://freeapi.miniprojectideas.com/api/User/GetAllUsers').subscribe({
    next : (res:any)=>{
      
     alert('success');
      
    },
    error: (error:any)=>{
     
      alert('fails')
    }


  })
 }


}
