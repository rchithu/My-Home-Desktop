import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-grocery-app',
  imports: [FormsModule,CommonModule],
  templateUrl: './grocery-app.html',
  styleUrl: './grocery-app.css',
})
export class GroceryApp {

  foodItemList =[
    {itemId:23 ,itemName:'Sugar',cost:234},
    {itemId:33 ,itemName:'Dhal',cost:124},
    {itemId:89 ,itemName:'Rice',cost:262},
    {itemId:26 ,itemName:'Wheat',cost:494},
    {itemId:83 ,itemName:'Oil',cost:254},
    {itemId:13 ,itemName:'Jaggery',cost:24},
    {itemId:93 ,itemName:'Salt',cost:74},
    {itemId:56 ,itemName:'Flour',cost:874}

  ];

  cartObj : any ={

    itemId: '',
    itemName:'',
    cost:0,
    quantity:0

  };

  selectedFoodList : any[] =[];

  totalcost: number=0;

  onAddItem(){
    this.totalcost=0;

    debugger;
    
     const itemRecord = this.foodItemList.find(m => m.itemId == this.cartObj.itemId);

     if (itemRecord != undefined){

      const itemalreadySelected = this.selectedFoodList.find(m => m.itemId == this.cartObj.itemId);

             if(itemalreadySelected != undefined){
                       itemalreadySelected.quantity = Number(this.cartObj.quantity) + Number(itemalreadySelected.quantity);            

                          }
     
      
             else{

                    this.cartObj.itemName=itemRecord.itemName + '-Rs-'+ itemRecord.cost;
                 this.cartObj.cost=itemRecord.cost;

               this.selectedFoodList.unshift(this.cartObj);
                }
        
      this.cartObj ={

    itemId: '',
    itemName:'',
    cost:0,
    quantity:0

  };
}

     this.selectedFoodList.forEach(element => {
       const total = element.quantity * element.cost;
      this.totalcost= this.totalcost + total;

     });

   
  }



  
}
