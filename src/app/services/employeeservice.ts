import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { EmployeeModel,loginModel,EmployeeListModel } from '../model/userModel';
import { map } from 'rxjs/operators';


@Injectable({
  providedIn: 'root',
})
export class Employeeservice {
  constructor(private http : HttpClient){}

  onLogin(obj:any)
  {
      return this.http.post('https://freeapi.miniprojectideas.com/api/EmployeeLeave/Login',obj);
  }

  getAllEmployees() : Observable<{ result: EmployeeListModel[] }>{
    return this.http.get<{ result: EmployeeListModel[] }>('https://freeapi.miniprojectideas.com/api/EmployeeLeave/GetEmployees');
  }
  

   getDepartments() {
    return this.http.get('https://freeapi.miniprojectideas.com/api/EmployeeLeave/GetDepartments').pipe(
      map((res:any)=>res.data)
    );

  }

  getDesignation(){
      return this.http.get('https://api.freeprojectapi.com/api/EmployeeApp/GetDepartments').pipe(map((res:any)=> res.data));
  }
 onSave(obj:EmployeeModel){
  return this.http.post('https://freeapi.miniprojectideas.com/api/EmployeeLeave/CreateEmployee',obj);
 }
 UpdateEmployee(id: number, obj:EmployeeModel){
  return this.http.put(`https://freeapi.miniprojectideas.com/api/EmployeeLeave/UpdateEmployee`,obj);
    
 }
 
  DeleteEmployee(id:any){
     this.http.delete(`https://freeapi.miniprojectideas.com/api/EmployeeLeave/DeleteById?id=${id}`).subscribe({
    next:(res:any)=>{
      
      alert('delete success');

    },
    error:(error:any)=>{
      alert('delete fails'); 

    }
  })

  }



}
