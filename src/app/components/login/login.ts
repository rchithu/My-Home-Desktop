import { Component,inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { loginModel } from '../../model/userModel';
import { Employeeservice } from '../../services/employeeservice';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  loginObj : loginModel = new loginModel();
  constructor(private router: Router) {}
  employee = inject(Employeeservice);

  onLogin(){
      this.employee.onLogin(this.loginObj).subscribe({
        next : (result:any)=>{
          if(result.result){
            alert('Login Successful');
           localStorage.setItem('logindata',JSON.stringify(result.data));
           console.log(result.data);
              this.router.navigate(['/dashboard']);

          }else{
            alert(result.message);
           
          }

        },
        error : (error:any)=>{
          alert('API error');
          

        }
      })

    
  }

}
