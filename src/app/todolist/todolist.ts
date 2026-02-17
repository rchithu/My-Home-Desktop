import { Component,OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface todoModel{
  
    id: number;
    title: string;
    status: boolean;
    isEdit: boolean;
}



@Component({
  selector: 'app-todolist',
  imports: [FormsModule,CommonModule],
  templateUrl: './todolist.html',
  styleUrl: './todolist.css',
})
export class Todolist implements OnInit {

 isSidePanel : boolean = false;
isEditAction:boolean = false;
  apiUrl = 'https://jsonplaceholder.typicode.com/users/1/todos';
  postapiUrl='https://jsonplaceholder.typicode.com/users/1/posts';

  todoObj : todoModel ={

    id:0,
    title:"",
    status:false,
    isEdit:false
  };

  oldObj:any;
  apiLst: todoModel[] = [];
  todoList: todoModel[] = [];
  datafromLS: todoModel[] = [];
  isDone:boolean =false;
  editIndex: number | null = null;
  checkboxIndex : number | null = null;

 enableEdit(item : todoModel) {
  this.oldObj = JSON.stringify(item);

    this.datafromLS.forEach(element =>{
        element.isEdit=false;

      });
 item.isEdit = true;
//  const oldStr = JSON.stringify(item);
//  const newstr = JSON.parse(oldStr);
//  this.oldObj= newstr;

}
cancel(item : todoModel){
  const old = JSON.parse(this.oldObj);
  item.isEdit = false;
  item.title= old.title;
  item.status=old.status;
}

  constructor(private http : HttpClient){}

  ngOnInit(): void {

      this.loadtodoList();
  }


  openSidePanel(){
    
  this.isSidePanel = true;
  console.log(this.isSidePanel);

}

loadtodoList(){
 

  const localData = JSON.parse(localStorage.getItem('todos') || '[]');
  this.datafromLS= localData;

  
      this.http.get<todoModel[]>(this.apiUrl).subscribe({
      next : (result:any) =>{
          // debugger;
         this.apiLst=result.slice(0, 10);
         this.apiLst.forEach(element =>{
          element['isEdit']=false;

         });
         this.todoList = [...this.datafromLS, ...this.apiLst];
        
        console.log('ApiList:', this.todoList);
        console.log('LocalList:', this.datafromLS);
      },
      error:(error:any)=>{
      
        console.log(error.error.message);
      }
        });

      
 
  }

    // LOAD FROM LOCAL STORAGE
getTodosFromLS() : todoModel[]{
  return JSON.parse(localStorage.getItem('todos') || '[]');

 
}

saveTodosToLS(todos: todoModel[]) {
  localStorage.setItem('todos', JSON.stringify(todos));
}



onSave(){
 
      // d: Date.now();

  //  this.todoObj.id = this.apiLst.length + Math.floor(Math.random() * 100);
       this.todoObj.id = Date.now() + Math.floor(Math.random() * 100);
       
      //  this.todoList.length +
      //    d.getHours() * 3600 +
      //   d.getMinutes() * 60 +
      //     d.getSeconds();

  
  if (!this.todoObj.title.trim()) return;
 
  this.http.post<todoModel[]>(this.postapiUrl,this.todoObj).subscribe({
      next : (response:any) =>{
        if (response.status === 201) {
         
        
        alert('Todo added successfully');
      }},
      error:(error:any)=>{
        
        if (error.status === 400) {
    alert('Invalid data');
  } else if (error.status === 404) {
    alert('Todo not found');
  } else if (error.status === 500) {
    alert('Server error');
  }
        console.log(error.error.message);
      }
      });
      
      const newTodo = { ...this.todoObj };
       this.datafromLS.unshift(newTodo);
        this.saveTodosToLS(this.datafromLS);
         this.todoList = [...this.datafromLS, ...this.apiLst];
          this.todoObj = { id: 0, title: '', status: false,isEdit:false };

        
        console.log(this.datafromLS);
        


}

onAdd(){

const emptyObj ={

    id:Date.now() + Math.floor(Math.random() * 100),
    title:"",
    status:false,
    isEdit:true
  };
  this.datafromLS.unshift(emptyObj);

}
updateTodo(todo: todoModel,id : number,i:number) {
  
  // this.isEditAction = true;
  //this.http.put(`${this.apiUrl}/${todo.id}`, todo)
   // .subscribe(() => {

    
      todo.isEdit=false;
      const index = this.datafromLS.findIndex(t => t.id === id);
      this.datafromLS[index] = todo;
      this.saveTodosToLS(this.datafromLS);
      //this.editIndex= null;
     // this.checkboxIndex=null;
    // this.disablecheck(i);
    //   this.isEditAction= !this.isEditAction;
   // });
}

toggle(){

  this.isEditAction=true;
}

deleteTodo(id: number) {
  
 // this.http.delete(`${this.apiUrl}/${id}`)
  //  .subscribe(() => {
      this.datafromLS = this.datafromLS.filter(t => t.id !== id);
      this.todoList = this.todoList.filter(t => t.id !== id);
      this.saveTodosToLS(this.datafromLS);
   // });
}

resetForm(){
  this.todoObj.title='';
}


}
