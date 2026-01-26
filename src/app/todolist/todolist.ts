import { Component,OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface todoModel{
  
    id: number;
    title: string;
    status: boolean;
}



@Component({
  selector: 'app-todolist',
  imports: [FormsModule,CommonModule],
  templateUrl: './todolist.html',
  styleUrl: './todolist.css',
})
export class Todolist implements OnInit {

  isSidePanel : boolean = false;
  apiUrl = 'https://jsonplaceholder.typicode.com/users/1/todos';
  postapiUrl='https://jsonplaceholder.typicode.com/users/1/posts';
  todoObj : todoModel ={

    id:0,
    title:"",
    status:false
  };
  todoList: todoModel[] = [];

   localStorageData: todoModel[] = [];

  constructor(private http : HttpClient){}

  ngOnInit(): void {

      this.loadtodoList();
  }


  openSidePanel(){
    
  this.isSidePanel = true;
  console.log(this.isSidePanel);

}

loadtodoList(){

  const localData = this.getTodosFromLS();

  if(localData.length > 0)
    {

    this.todoList = localData;
     }
  else{
      this.http.get<todoModel[]>(this.apiUrl).subscribe({
      next : (result:any) =>{
          // debugger;
         this.todoList=result.slice(0, 10);
         this.saveTodosToLS(this.todoList);
         console.log(this.todoList);
      },
      error:(error:any)=>{
        debugger;
        console.log(error.error.message);
      }
        });

      }
 
  }

    // LOAD FROM LOCAL STORAGE
getTodosFromLS() : todoModel[]{
return JSON.parse(localStorage.getItem('todos') || '[]');
}

saveTodosToLS(todos: todoModel[]) {
  localStorage.setItem('todos', JSON.stringify(todos));
}



onSave(){

  debugger
  if (!this.todoObj.title.trim()) return;
 
  this.http.post<todoModel[]>(this.postapiUrl,this.todoObj).subscribe({
      next : (response:any) =>{
        if (response.status === 201) {

          const d = new Date();
       this.todoObj.id =
         d.getHours() * 3600 +
        d.getMinutes() * 60 +
          d.getSeconds();
        
          this.resetForm();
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
      debugger;
      this.todoList.unshift(this.todoObj);
        this.saveTodosToLS(this.todoList);
        


}
updateTodo(todo: todoModel) {
  debugger;
  this.http.put(`${this.apiUrl}/${todo.id}`, todo)
    .subscribe(() => {
      const index = this.todoList.findIndex(t => t.id === todo.id);
      this.todoList[index] = todo;
      this.saveTodosToLS(this.todoList);
    });
}

deleteTodo(id: number) {
  debugger;
  this.http.delete(`${this.apiUrl}/${id}`)
    .subscribe(() => {
      this.todoList = this.todoList.filter(t => t.id !== id);
      this.saveTodosToLS(this.todoList);
    });
}

resetForm(){
  this.todoObj.title='';
}

}
