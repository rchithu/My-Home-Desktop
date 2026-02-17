import { Component,inject,signal,OnInit, ViewChild,ElementRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Employeeservice } from '../../services/employeeservice';
import {  EmployeeModel,EmployeeListModel } from '../../model/userModel';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { AsyncPipe, CommonModule } from '@angular/common';
import { EmployeeForm } from '../employee-form/employee-form';
@Component({
  selector: 'app-employee',
  imports: [FormsModule, AsyncPipe,EmployeeForm,CommonModule],
  templateUrl: './employee.html',
  styleUrl: './employee.css',
})
export class Employee implements OnInit {
  employeeList: EmployeeListModel[] = [];
  employeeObj: EmployeeModel = new EmployeeModel();
  isEditMode = false;
  selectedEmployeeId!: number;
  deptList$: Observable<any[]> = new Observable<any[]>;


  


  @ViewChild('empForm') empForm!: ElementRef;

  http =inject(HttpClient);

  employeeService = inject(Employeeservice);

  ngOnInit(): void {
    this.getEmployees();
    this.deptList$ = this.employeeService.getDepartments();
   


    console.log(this.deptList$);
  }




  openempForm() {
    
      this.isEditMode = false;

  this.employeeObj = {
    employeeId: 0,
    employeeName: '',
    emailId: '',
    password: '',
    contactNo: '',
    deptId: 0,
    gender: '',
    role: ''
  };
this.openModal();
 
  }
  openModal(){
    if (this.empForm) {
     this.empForm.nativeElement.style.display = 'block';
   }
  }
  closeempForm() {
    if (this.empForm) {
      this.empForm.nativeElement.style.display = 'none';
    }
  }
  getEmployees() {
    debugger;
    this.employeeService.getAllEmployees().subscribe({
      next: (response: any) => {
        this.employeeList = response.data.slice(0, 50);
        console.log(response.data);
       
              },
      error: (error: any) => {
        alert('API error');
        console.log(error.error);
      },
    });
  }

  editEmployee(item: any) {

  this.isEditMode = true;
  this.selectedEmployeeId = item.employeeId;

  this.employeeObj = {
    employeeId: item.employeeId,
    employeeName: item.employeeName,
    emailId: item.emailId,
    password: '',
    contactNo: item.contactNo,
    deptId: item.deptId,
    gender: item.gender,
    role: item.role
  };

  this.openModal();
}





deleteEmployee(id:any){
  debugger;
 
    this.http.delete(`https://freeapi.miniprojectideas.com/api/EmployeeLeave/DeleteEmployee?id=${id}`).subscribe({
    next:(res:any)=>{
      
      alert('delete success');
      this.getEmployees();

    },
    error:(error:any)=>{
      alert('delete fails'); 

    }
  })

}
  onSaveEmployee(formData: any) {

     if (this.isEditMode) {

      debugger;
       this.employeeService.UpdateEmployee(formData.employeeId, formData).subscribe({
         next: (response: any) => {
           alert('Employee Updated Successfully');
           console.log(response.data);

           this.getEmployees();
           this.resetForm();
           this.closeempForm();
         },
         error: (error: any) => {
           alert('API error');
           console.log('employee creation:' + JSON.stringify(this.employeeObj));
           console.log(error.error);
           this.closeempForm();
         },
       });
     } else {
      //  formData.employeeId = Math.floor(Math.random() * 1000) + 1;

      debugger;
       this.employeeService.onSave(formData).subscribe({
         next: (response: any) => {
           alert('Employee created Successfully');
           console.log(response.data);

           this.getEmployees();
           this.resetForm();
           this.closeempForm();
         },
         error: (error: any) => {
           alert('API error');
           console.log('employee creation:' + JSON.stringify(this.employeeObj));
           console.log(error.error);
           this.closeempForm();
         },
       });
     }
}

resetForm()
{
        this.employeeObj.employeeName = '';
        this.employeeObj.emailId = '';
        this.employeeObj.contactNo = '';
        this.employeeObj.deptId = 0;
        this.employeeObj.gender = '';
        this.employeeObj.role = '';
        this.employeeObj.password='';

}






}

