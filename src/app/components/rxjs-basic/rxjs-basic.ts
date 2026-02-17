import { HttpClient } from '@angular/common/http';
import { Component,inject } from '@angular/core';
import { Observable,of,from ,interval,timer,concatMap, filter,map,take} from 'rxjs';
import { Master } from '../../services/master';
import { ReactiveFormsModule,FormControl } from '@angular/forms';

@Component({
  selector: 'app-rxjs-basic',
  imports: [ReactiveFormsModule],
  templateUrl: './rxjs-basic.html',
  styleUrl: './rxjs-basic.css',
})
export class RxjsBasic {

  cityList : string[] =["Tamilnadu","Banglore","Hydrabed"];
  cityList1$ = of(["Tamilnadu","Banglore","Hydrabed"]);
  cityList2$ = from(["Tamilnadu","Banglore","Hydrabed"]);
  numList$ = from ([11,54,89,66,21,24,36]);
  numList1$ = of([12,34,5,6,78,90,34]);

    master=inject(Master);
   myInterval$ = interval(1000);
  // myTimer$ = timer(5000);
// searchControl = new FormControl('');

 constructor(){
  //  this.searchControl.valueChanges.pipe(
  //   filter((res): res is string => !!res && res.length >= 3)

  //  ).subscribe(res=>{
  //       console.log(res);
  // })

  
  // this.searchControl.valueChanges.subscribe(res=>{
  //       console.log(res);
  // })
   this.myInterval$.pipe(take(6)).subscribe(res=>{
  console.log(res);})
  // this.myInterval$.pipe(filter(m =>m%2==0)).subscribe(res=>{
  //   console.log(res);
  // })
  // this.master.getSingleUser().subscribe(res=>{
  //   console.log(res);
  // })

  // this.master.getJsonUser().subscribe(res=>{
  //   console.log(res);
  // });
  
// this.numList$.subscribe((res:number)=>{
//   console.log(res);
// })

// this.numList$.pipe(filter(num => num%2== 0)).subscribe((res:number)=>{
//   console.log(res);

// })

// this.numList1$.pipe(map((result)=> result.filter(m=>m%2==0))).subscribe(res=>{
//   console.log(res);
// })


//   const source = of(1, 2, 3);

// timer(3000)
//   .pipe(concatMap(() => source))
//   .subscribe(console.log);
//   this.myTimer$.subscribe((res:number)=>{
//     console.log("Timer:" + res);
//   })

//   this.myInterval$.subscribe((res:number)=>{
//     console.log("Interval:" + res);
//   })

  // this.cityList1$.subscribe((cityData :string[])=>{
  //     console.log(cityData);
  // })
  // this.cityList2$.subscribe((city:string)=>{
  //   console.log(city);
  // })
  //  const myObj$ = new Observable(value =>{
  //    value.next("This is Basic Example");
 
  // } );
  // myObj$.subscribe(message =>{

  //   console.log(message);
  // })

 }

}
