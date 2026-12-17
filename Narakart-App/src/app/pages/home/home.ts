import { Component, inject, OnInit, signal, Signal } from '@angular/core';
import { Product } from '../../services/product';
import { HttpErrorResponse } from '@angular/common/http';
import { ICategory, IProduct } from '../../model/product.model';
import { ApiResponseModel } from '../../model/Api.Response.Model';
import { Observable } from 'rxjs';
import { AsyncAction } from 'rxjs/internal/scheduler/AsyncAction';
import { AsyncPipe } from '@angular/common';

@Component({
  imports: [AsyncPipe],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit{

  productList = signal<IProduct[]>([]);
  $categoriesList: Observable<ICategory[]> = new Observable<ICategory[]>();
  productServ = inject(Product);


  ngOnInit(): void {
    this.getAllProducts();
    console.log(this.productList);
    this.$categoriesList = this.productServ.getAllCategories();
    
  }

  getAllProducts(){
     this.productServ.getAllProducts().subscribe({
      next:(res: ApiResponseModel) => {
        this.productList.set(res.data);
      },
      error:(error:HttpErrorResponse)=>{
          console.log("error ");

      }
    })
  }

}
