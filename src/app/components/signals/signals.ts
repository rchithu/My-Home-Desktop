import { Component,Signal,signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-signals',
  imports: [],
  templateUrl: './signals.html',
  styleUrl: './signals.css',
})
export class Signals {

  // courseName : string = "Angular 21";
  courseName : WritableSignal<string>= signal("Angular 21");
  rollnum = signal("12321");
  stuObj = signal({name:"chitra",age:30});
 strArray = signal(["aaa","bbb","ccc"]);


  constructor(){
    console.log('before',this.courseName());
    setTimeout(()=>
    {
      this.courseName.set("ReactJs");
      console.log('After',this.courseName());

    },3000)
  }

  changeCourse(){
    this.courseName.set("Java");
  }

}


