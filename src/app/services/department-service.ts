import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DepartmentListModel } from '../model/userModel';

@Injectable({
  providedIn: 'root',
})
export class DepartmentService {

  constructor(private http: HttpClient){}
  
   

getAllDepartments(){
  return this.http.get('/api/TicketsNew/GetDepartments');
}


CreateDepartment(obj:DepartmentListModel){
   return this.http.post('api/TicketsNew/CreateDepartment',obj);
}

UpdateDepartment(obj:DepartmentListModel){
   return this.http.put(`/api/TicketsNew/UpdateDepartment`,obj);

}
DeleteDepartment(id: number){
   return this.http.delete(`/api/TicketsNew//DeleteDepartment?id=${id}`);
}



 
}
