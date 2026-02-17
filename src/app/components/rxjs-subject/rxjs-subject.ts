import { Component, OnInit,inject } from '@angular/core';
import { Subject } from 'rxjs';
import { Master } from '../../services/master';

@Component({
  selector: 'app-rxjs-subject',
  imports: [],
  templateUrl: './rxjs-subject.html',
  styleUrl: './rxjs-subject.css',
})
export class RxjsSubject implements OnInit {
  masterService = inject (Master);
  subVariable$ = new Subject();
  subNumber$ = new Subject<number>();
  takeTill = new Subject<void>();

  courseName$ : Subject<string> = new Subject<string>();

  //we can not intialize subject directly
  // initSubject$ = new Subject("ASB");

  constructor(){
    debugger;
    setTimeout(()=>{
      this.subVariable$.next("Angular20");
      this.subNumber$.next(1213323);
      this.takeTill.next();
      this.masterService.courseDuration$.next("4Months");
    },4000)
    
  }


  ngOnInit(): void {
    debugger;
    this.subVariable$.subscribe(res =>{
      console.log(res);
      debugger;
    })
    this.subNumber$.subscribe(res =>{
      console.log(res);
      debugger;
    })

    this.masterService.courseDuration$.subscribe(res =>{
         console.log(res);
         debugger;
    })
  }

}
