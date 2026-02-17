export class loginModel {
    emailId: string;
    password :string;

    constructor(){
        this.emailId='';
        this.password='';
    }

}

export interface APIResponseModel{

    message:string;
    result:boolean;
    data:any;

}
export class DepartmentListModel {
  deptId: number;
  deptName: string;
  createdDate: string;

  constructor(){
    this.deptId=0;
 this. deptName='';
   this. createdDate= '';
  }
}

export class EmployeeModel {
  employeeId: number;
  employeeName: string;
  contactNo: string;
  deptId: number;
  emailId: string;
  gender: string;
  role: string;
  password:string;

  constructor() {
    this.employeeId = 0;
    this.employeeName = '';
    this.contactNo = '';
    this.emailId = '';
    this.deptId = 0;
    this.gender = '';
    this.password='';
    this.role = '';
  }
}
  

export class EmployeeListModel{

    
  employeeId: number;
  employeeName: string;
  contactNo: string;
  deptId:number;
  emailId: string;
  deptName: string;
   role: string;


  constructor(){
    this. employeeId=0;
this. employeeName= '';
 this. contactNo= '';
  this.emailId= '';
  this.deptId=0;
  this.deptName= '';
  
   this. role= '';
 
  }

}
 

 