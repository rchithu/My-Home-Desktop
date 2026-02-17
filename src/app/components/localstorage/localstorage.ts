import { Component } from '@angular/core';
import { FormGroup, FormsModule, ReactiveFormsModule,FormControl,Validators } from '@angular/forms';

@Component({
  selector: 'app-localstorage',
  imports: [ReactiveFormsModule,FormsModule],
  templateUrl: './localstorage.html',
  styleUrl: './localstorage.css',
})
export class Localstorage {
  
  isEditList : boolean = false;
  employeeForm : FormGroup = new FormGroup({});
  employeeObj : EmployeeModel = new EmployeeModel();
  employeeList :EmployeeModel[]= [];

  constructor(){
   
    this.createForm();

    const oldData = localStorage.getItem("EmpData");

    if(oldData != null){
      const parsedData = JSON.parse(oldData);
      this.employeeList = parsedData;
    }
  }

  createForm(){
    this.employeeForm = new FormGroup({
      empId : new FormControl(this.employeeObj.empId),
      name : new FormControl(this.employeeObj.name,[Validators.required]),
      city : new FormControl(this.employeeObj.city),
      state : new FormControl(this.employeeObj.state),
      email : new FormControl(this.employeeObj.email),
      phone : new FormControl(this.employeeObj.phone),
      pincode : new FormControl(this.employeeObj.pincode,[Validators.required,Validators.minLength(6)]),
      address : new FormControl(this.employeeObj.address)

    })
  }

  onSave(){

    debugger;

    const oldData = localStorage.getItem("EmpData");

    if(oldData != null){
      const parsedData = JSON.parse(oldData);
      this.employeeList = parsedData;

      this.employeeForm.controls['empId'].setValue(parsedData.length +1);
      this.employeeList.unshift(this.employeeForm.value);

    }
    else{
      this.employeeList.unshift(this.employeeForm.value);
      
    }
    localStorage.setItem("EmpData",JSON.stringify(this.employeeList));

  }


  onEdit(item:EmployeeModel){

    this.employeeObj=item;
    this.isEditList=true;
    this.createForm();

    }
  onUpdate(){

    const record = this.employeeList.find(m => m.empId == this.employeeForm.controls['empId'].value);

    if(record != undefined){
      record.name = this.employeeForm.controls['name'].value;
       record.city = this.employeeForm.controls['city'].value;
        record.state = this.employeeForm.controls['state'].value;
         record.address = this.employeeForm.controls['address'].value;
          record.email = this.employeeForm.controls['email'].value;
           record.phone = this.employeeForm.controls['phone'].value;

    }
    localStorage.setItem("EmpData",JSON.stringify(this.employeeList));
    this.employeeObj = new EmployeeModel();

  }

  onDelete(id:number){


    const isDelete= confirm("Are you sure to want to Delete");
    if(isDelete)
{
  const index = this.employeeList.findIndex(m=>m.empId==id);
  if (index !== -1) {
  this.employeeList.splice(index,1);
  localStorage.setItem("EmpData",JSON.stringify(this.employeeList));
  }
//    Alternative Idea
//   this.employeeList = this.employeeList.filter(e => e.empId !== id);
// localStorage.setItem('EmpData', JSON.stringify(this.employeeList));
}


  }

}


export class EmployeeModel{
empId:number;
name:string;
city:string;
state:string;
email:string;
phone:string;
address:string;
pincode:string;

constructor(){
    this.empId=1;
    this.name='';
    this.state='';
    this.city='';
    this.email='';
    this.phone='';
    this.address='';
    this.pincode='';
}
}