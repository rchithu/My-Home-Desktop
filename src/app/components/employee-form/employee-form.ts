import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { AsyncPipe, CommonModule } from '@angular/common';
import { Component, inject, OnInit, ViewChild, ElementRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Input,Output,EventEmitter,signal,WritableSignal } from '@angular/core';

import { Employeeservice } from '../../services/employeeservice';
import { EmployeeModel, EmployeeListModel } from '../../model/userModel';

@Component({
  selector: 'app-employee-form',
  imports: [FormsModule,CommonModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeForm implements OnInit {


  @Input() isEditMode = false;
@Input() employeeObj: EmployeeModel = new EmployeeModel();
@Input() showActions = true;
@Output() save = new EventEmitter<any>();
@Output() close = new EventEmitter<void>();


  // employeeObj: EmployeeModel = new EmployeeModel();

  deptList$: Observable<any[]> = new Observable<any[]>();
  employeeService = inject(Employeeservice);

deptList1: WritableSignal<any[]> = signal([]);
desgList1: WritableSignal<any[]> = signal([]);
constructor(private http : HttpClient){}

  ngOnInit(): void {
    this.deptList$ = this.employeeService.getDepartments();
    this.getDepartments1();
  }
  openempForm() {}

  closeempForm() {
    this.close.emit();
  }


   getDepartments1(){

  this.http.get('https://api.freeprojectapi.com/api/EmployeeApp/GetDepartments').subscribe({
    next:(res:any)=>{
      this.deptList1.set(res);    
    }

  });
}
  getDesignation(event:any){
    const deptid =event.target.value;
     this.http.get('https://api.freeprojectapi.com/api/EmployeeApp/GetDesignationsByDeptId?deptId=' + deptid).subscribe({
    next:(res:any)=>{
      this.desgList1.set(res);    
    }

  });
  }
  onSaveEmployee() {
    
       this.save.emit(this.employeeObj);
       
  }



  upload(event:any){


    
  }
}
