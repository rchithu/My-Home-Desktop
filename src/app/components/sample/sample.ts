import { Component,ViewChild,ElementRef,inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Master } from '../../services/master';

@Component({
  selector: 'app-sample',
  imports: [FormsModule],
  templateUrl: './sample.html',
  styleUrl: './sample.css',
})
export class Sample {

  userId=0;
  masterService = inject(Master)

  getUser()
{
this.masterService.getUserById(this.userId).subscribe((res:any) =>{
  console.log(res);
  debugger;
})
}
}
