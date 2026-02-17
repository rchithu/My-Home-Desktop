import { CommonModule } from '@angular/common';
import { Component,inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Master } from '../../services/master';

@Component({
  selector: 'app-weblogin',
  imports: [FormsModule,CommonModule],
  templateUrl: './weblogin.html',
  styleUrl: './weblogin.css',
})
export class Weblogin {

  loginObj={
    userName:'',
    password:''

  }
   masterService = inject(Master);
  router = inject(Router);
  onLogin(){

    if(this.loginObj.userName == "admin" && this.loginObj.password == "123456"){
        this.router.navigateByUrl('admin');
        localStorage.setItem('Credential','admin');
        this.masterService.onLogin.next(true);
    }
    else
    {
      alert('Wrong Credentials')
    }
  }


}
