import { HttpClient } from '@angular/common/http';
import { Injectable,inject } from '@angular/core';
import { BehaviorSubject, Subject,map ,tap,Observable, shareReplay} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Master {

  onLogin:Subject<boolean>=new Subject<boolean>();

  courseDuration$ = new BehaviorSubject<string>("2 months");

  roleSubject$ = new Subject();
  roleBehaviour$ = new BehaviorSubject("");

 private userDetails = new Map<number,Observable<any>>();

  http=inject(HttpClient);

  getJsonUser(){
     return this.http.get('https://jsonplaceholder.typicode.com/users').pipe(
      tap((userList=>{})),
      map((userList:any) => userList.map((user:any)=>{
        return { id : user.id, name: user.name}
      }))

     );
   }

   getSingleUser(){
    return this.http.get('https://jsonplaceholder.typicode.com/users/2').pipe(
      map((userData:any)=> userData.address)
    )
   }

   getUserById(id:number) : any | undefined{

    if(!this.userDetails.has(id)){
       const userDataObs = this.http.get('https://jsonplaceholder.typicode.com/users/'+ id).pipe(shareReplay(1)) ;

    this.userDetails.set(id,userDataObs);

    }
    return this.userDetails.get(id);

   }
  //   getUserById(id:number){
  //   return this.http.get('https://jsonplaceholder.typicode.com/users/'+ id)
    
  //  }
  
}
