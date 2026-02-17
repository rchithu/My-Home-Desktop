import { HttpClient } from '@angular/common/http';
import { Component, OnInit , ViewChild,ElementRef} from '@angular/core';

@Component({
  selector: 'app-lifecycle',
  imports: [],
  templateUrl: './lifecycle.html',
  styleUrl: './lifecycle.css',
})
export class Lifecycle implements OnInit {
   
  @ViewChild('txt') mytext ! : ElementRef;
 // http= inject(HttpClient);

  constructor(){

  }
  ngOnInit(): void {

    this.getUser();
    
  }
  read(){
const value = this.mytext.nativeElement.value;

  }
  getUser(){
   // return this.http.get('https://jsonplaceholder.typicode.com/users').subscribe(()=>{


    //});
  }
}
