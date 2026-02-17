import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {

   const router = inject(Router);
  const isLoggedin = localStorage.getItem('TokenCredential');
 
  if(isLoggedin != null){
    return true;
  }else{
    router.navigateByUrl('/apilogin');

    return false;

  }
  
};
