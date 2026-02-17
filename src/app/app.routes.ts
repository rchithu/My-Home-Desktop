import { Routes } from '@angular/router';
import { Todolist } from './todolist/todolist';
import { Notfound } from './components/notfound/notfound';
import { Signals } from './components/signals/signals';
import { Lifecycle } from './components/lifecycle/lifecycle';
import { GroceryApp } from './components/grocery-app/grocery-app';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';
import { Layout } from './components/layout/layout';
import { Employee } from './components/employee/employee';
import { Leave } from './components/leave/leave';
import { Department } from './components/department/department';
import { Sample } from './components/sample/sample';
import { Feestracking } from './components/feestracking/feestracking';
import { Weblogin } from './components/weblogin/weblogin';
import { Admin } from './components/admin/admin';
import { Apilogin } from './components/apilogin/apilogin';
import { Logindashboard } from './components/logindashboard/logindashboard';
import { authGuard } from './guards/auth-guard';
import { RxjsBasic } from './components/rxjs-basic/rxjs-basic';
import { RxjsSubject } from './components/rxjs-subject/rxjs-subject';
import { RxjsForkjoin } from './components/rxjs-forkjoin/rxjs-forkjoin';
import { Localstorage } from './components/localstorage/localstorage';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'apilogin',
    pathMatch: 'full',
  },
  {
    path: 'apilogin',
    component: Apilogin,
  },
  {
    path: '',
    component: Layout,
    canActivate: [authGuard],
    children: [
      {
        path: 'logindashboard',
        component: Logindashboard,
      },

      {
        path: 'rxjsbasic',
        component: RxjsBasic,
      },
      {
        path: 'rxjssubject',
        component: RxjsSubject,
      },
       {
        path: 'rxjsforkjoin',
        component: RxjsForkjoin,
      },
       {
        path: 'localstorage',
        component: Localstorage,
      },

      {
        path: 'todolist',
        component: Todolist,
      },
      {
        path: 'groceryapp',
        component: GroceryApp,
      },

      {
        path: 'lifecycle',
        component: Lifecycle,
      },
      {
        path: 'signals',
        component: Signals,
      },
      {
        path: 'employee',
        component: Employee,
      },

      { path: 'feestracking',
         component: Feestracking },

      {
        path: 'admin',
        component: Admin,
      },
        {
        path: 'sample',
        component: Sample,
      },

      {
        path: '**',
        component: Notfound,
      },
    ],
  },

  //     {
  //   path: '',
  //   redirectTo: 'login',
  //   pathMatch: 'full'
  // },
  // {
  //      path : 'login',
  //      component : Login
  //  },

  //  {
  //      path : '',
  //      component : Layout,
  //      children :[
  //             {
  //                 path : 'dashboard',
  //                 component : Dashboard
  //             },
  //             {
  //                 path : 'department',
  //                 component : Department
  //             },
  //             {
  //                 path : 'employee',
  //                 component : Employee
  //             },
  //             {
  //                 path : 'leave',
  //                 component : Leave
  //             },
  //             {
  //                 path : 'feestracking',
  //                 component : Feestracking
  //             },
  //             {
  //                 path : 'sample',
  //                 component : Sample
  //             }

  //      ]
  //  }
];
