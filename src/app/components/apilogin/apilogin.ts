import { HttpClient } from '@angular/common/http';
import { Component,inject } from '@angular/core';
import { ReactiveFormsModule,FormGroup, FormControl, FormsModule } from '@angular/forms';
import { Master } from '../../services/master';
import { Router} from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-apilogin',
  imports: [ReactiveFormsModule,CommonModule,FormsModule],
  templateUrl: './apilogin.html',
  styleUrl: './apilogin.css',
})
export class Apilogin {

  loginForm : FormGroup = new FormGroup({

    emailId:new FormControl(""),
    password:new FormControl("")

  })
  http = inject(HttpClient);
   masterService = inject(Master);
  router = inject(Router);
  onLogin(){

    const formValue= this.loginForm.value;
debugger;

    this.http.post('https://freeapi.miniprojectideas.com/api/User/Login',formValue).subscribe({

        next : (res:any)=>{
          if(res.result){
            alert('login success');
            localStorage.setItem('Credential',res.data);
            localStorage.setItem('TokenCredential',res.data.token);
            this.router.navigateByUrl('/logindashboard');
             this.masterService.onLogin.next(true);
          }
          else{
            alert(res.message);
          }
        },
        error: (error:any)=>{

          alert(error.error);

        }

    })

  }


  

}
