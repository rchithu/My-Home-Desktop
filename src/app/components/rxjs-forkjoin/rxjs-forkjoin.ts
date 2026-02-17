import { HttpClient } from '@angular/common/http';
import { Component,inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { forkJoin, of, switchMap,debounceTime,filter,distinctUntilChanged, mergeMap,Subject, concatMap, exhaustMap } from 'rxjs';

@Component({
  selector: 'app-rxjs-forkjoin',
  imports: [ReactiveFormsModule],
  templateUrl: './rxjs-forkjoin.html',
  styleUrl: './rxjs-forkjoin.css',
})
export class RxjsForkjoin {

  cityList$ = of(["Chennai","Trichy","Madurai"]);
  stateList$ = of(["Tamilnadu","Bangalore","Hydrabed"]);
  loginClick$ = new Subject<void>();

  searchControl: FormControl= new FormControl();

  http = inject(HttpClient);

  constructor(){

    // this.searchControl.valueChanges.subscribe((search : string) =>{
    //   debugger;

    //   this.http.get('https://jsonplaceholder.https://dummyjson.com/products/search?q=' + search).subscribe(res =>
    //     {
    //       console.log(res);
    //     }
    //   )

    // })

    // this.searchControl.valueChanges.pipe(
    //   switchMap((search:string) => this.http.get(`https://dummyjson.com/products/search?q=${search}`) )

    // ).subscribe((res:any)=> {
    //   console.log(res);
    // })
    //   this.searchControl.valueChanges.pipe(
    //  mergeMap((search:string) => this.http.get(`https://dummyjson.com/products/search?q=${search}`) )

    // ).subscribe((res:any)=> {
    //   console.log(res);
    // })
    //      this.searchControl.valueChanges.pipe(
    //  concatMap((search:string) => this.http.get(`https://dummyjson.com/products/search?q=${search}`) )

    // ).subscribe((res:any)=> {
    //   console.log(res);
    // })


     this.loginClick$.pipe(
      exhaustMap(()=> {
       return this.http.get('https://jsonplaceholder.typicode.com/users')})
     ).subscribe(res =>{
      console.log(res);
     })
    

// filter((text): text is string => (text?.length ?? 0) >= 2)
  //   this.searchControl.valueChanges
  // .pipe(
  //   debounceTime(400),
  //   filter((text) => text && text.length >= 2),
  //   distinctUntilChanged(),
  //   switchMap((search: string) =>
  //     this.http.get(
  //       `https://dummyjson.com/products/search?q=${search}`
  //     )
  //   )
  // )
  // .subscribe(res => {
  //   console.log(res);
  // });

  //   const posts$ = this.http.get('https://jsonplaceholder.typicode.com/posts');
  //   const users$ = this.http.get('https://jsonplaceholder.typicode.com/users');
  //   debugger;
  //   forkJoin([users$,posts$]).subscribe(httpres =>{
  //     console.log(httpres[0]);
  //     console.log(httpres[1]);
  //     debugger;
  //   })


  //   this.cityList$.subscribe(city =>{
  //     console.log(city);
  //     debugger;
  //   })
  //   this.stateList$.subscribe(state =>{
  //     console.log(state);
  //     debugger;
  //   })



  //   forkJoin([this.cityList$,this.stateList$]).subscribe(res=>{
  //     console.log(res[0]);
  //     console.log(res[1]);
  //     debugger;
  //   })
   }

   onbtnClick(){
    this.loginClick$.next();
   }

}
