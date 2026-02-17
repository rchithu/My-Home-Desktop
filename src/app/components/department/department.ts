import { Component,inject, OnInit,signal } from '@angular/core';
import { DepartmentService } from '../../services/department-service';
import { DepartmentListModel } from '../../model/userModel';
import { FormsModule } from '@angular/forms';
import { CommonModule, DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-department',
  imports: [FormsModule,DatePipe,CommonModule],
  templateUrl: './department.html',
  styleUrl: './department.css',
})
export class Department implements OnInit {


isListView : boolean = true;
isEditView: boolean =false;
departmentService =inject(DepartmentService);
deptList : DepartmentListModel[] = [];
deptObj : DepartmentListModel = new DepartmentListModel();



    ngOnInit(): void {
      this.getDepartments();
        
    }

    
  getDepartments(){
      debugger;
      this.departmentService.getAllDepartments().subscribe((res:any)=>{
      console.log(res.data);
      this.deptList = res.data;
    
     });
  }
      

createDepartment(){
    debugger;
    if(this.isEditView){

       this.departmentService.UpdateDepartment(this.deptObj).subscribe({
    next :(res:any)=>{
      alert('Update Success');
      this.resetForm();
    this.getDepartments();},
      
    error:(error:any)=>{
      alert('Update Fails');}
     });
    }
    else{
    // this.deptObj.deptId= Math.floor(Math.random() *500);
     this.departmentService.CreateDepartment(this.deptObj).subscribe({
      next :(res:any)=>{
        
           alert('Create Success');
           this.getDepartments();
           this.resetForm();
      
        
     
    },
      
    error:(error:any)=>{
      alert('Create Fails'); }

  });}
}
  

editDepartment(obj:DepartmentListModel){

 this. isListView = false;
 this. isEditView =true;
 this.deptObj= obj;
        debugger;
 
}
    
deleteDepartment(id:number){
  debugger;

  this.departmentService.DeleteDepartment(id).subscribe({
    next :(res:any)=>{
      alert('Delete Success');},
    error:(error:any)=>{
      alert('Delete Fails');}

  });
}


resetForm(){

  this.deptObj.deptId=0;
  this.deptObj.deptName='';
  this.deptObj.createdDate='';

}

}
