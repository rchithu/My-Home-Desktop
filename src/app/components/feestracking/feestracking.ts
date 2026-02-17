import { CommonModule,AsyncPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component,ViewChild,ElementRef, OnInit,inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-feestracking',
  imports: [CommonModule,FormsModule,AsyncPipe],
  templateUrl: './feestracking.html',
  styleUrl: './feestracking.css',
})
export class Feestracking implements OnInit {


http =inject(HttpClient);

isEditMode=false;
enrollmentObj: EnrollmentModel= new EnrollmentModel();
enrollmentList :EnrollmentModel[]= [];
@ViewChild ('modalform') modalform !: ElementRef;

batchList$!: Observable<any[]> ;

ngOnInit(): void {

this.batchList$=this.getBatches();
this.getEnrollment();

  console.log(this.batchList$);
}

getBatches(){

  return this.http.get<any[]>('https://api.freeprojectapi.com/api/FeesTracking/batches');
  
}
getEnrollment(){
  debugger;

  this.http.get('https://api.freeprojectapi.com/api/FeesTracking/getAllEnrollments').subscribe({
    next:(res:any)=>{
      this.enrollmentList=res;
      console.log(this.enrollmentList);
      alert('list success');

    },
    error:(error:any)=>{
      alert('list fails');

    }
  })

}


createEnrollment(){
  debugger;

  if (!this.isEditMode){
    debugger;
  debugger;
 this.http.post('https://api.freeprojectapi.com/api/FeesTracking/addNewEnrollment',this.enrollmentObj).subscribe({
  next: (res:any)=>{
    alert('create success');
    this.getEnrollment();
    this.resetForm();
    this.closeModal();
    
  },
  error:(error:any)=>{
    alert('create fails');
    this.closeModal();

  }

 })
}else{
  debugger;
  const id= this.enrollmentObj.enrollmentId;
   this.http.put(`https://api.freeprojectapi.com/api/FeesTracking/updateEnrollment?id=${id}`,
  this.enrollmentObj).subscribe({
    next:(res:any)=>{
      
      this.getEnrollment();
      console.log(this.enrollmentList);
      alert('update success');
      this.resetForm();
      this.closeModal();

    },
    error:(error:any)=>{
      alert('update fails ');

    }
  })

  
}


}


onEdit(item:any){
  debugger;
this.isEditMode=true;
this.enrollmentObj={

  enrollmentId: item.enrollmentId,
  studentName: item.studentName,
  contactNo: item.contactNo,
  totalFees: item.totalFees,
  emi1:item.emi1,
  emi2: item.emi12,
  emi3: item.emi13,
  totalReceived: item.totalReceived,
  status: item.status,
  isSoftDelete: item.isSoftDelete,
  batchId: item.batchId
  
}
this.openModal();

}

onDelete(id:any){
  debugger;

 

  
}

resetForm(){
    this.enrollmentObj.enrollmentId=0;
  this.enrollmentObj.studentName='';
 this.enrollmentObj. contactNo='';
 this.enrollmentObj. totalFees=0;
 this.enrollmentObj. emi1=0;
 this.enrollmentObj. emi2=0;
  this.enrollmentObj.emi3=0;
 this.enrollmentObj. totalReceived=0;
 this.enrollmentObj. status='';
  this.enrollmentObj.isSoftDelete= false;
  this.enrollmentObj.batchId=0;
}

  openModal(){
      if (this.modalform) {
     this.modalform.nativeElement.style.display = 'block';
   }

  }

  closeModal(){

    if(this.modalform){
      this.modalform.nativeElement.style.display="none";
    }
  }
}



export class EnrollmentModel{


  enrollmentId: number;
  studentName: string;
  contactNo: string;
  totalFees: number;
  emi1: number;
  emi2: number;
  emi3: number;
  totalReceived: number;
  status: string;
  isSoftDelete: boolean;
  batchId: number;

  constructor(){

    this.enrollmentId=0;
  this.studentName='';
 this. contactNo='';
 this. totalFees=0;
 this. emi1=0;
 this. emi2=0;
  this.emi3=0;
 this. totalReceived=0;
 this. status='';
  this.isSoftDelete= false;
  this.batchId=0;

  }
}