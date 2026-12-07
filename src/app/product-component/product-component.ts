import { Component, inject, signal } from '@angular/core';
import { ProductService } from '../shared/product-service';
import { FormBuilder } from '@angular/forms';

@Component({
  imports: [],
  standalone: true,
  selector: 'app-product-component',
  styleUrl: './product-component.css',
  templateUrl: './product-component.html',
})
export class ProductComponent {
  builder = inject(FormBuilder)
  productService = inject(ProductService)
  productList = signal<any[]>([])
  
  productForm = this.builder.group({
    id: [null as number | null],
    name: [''],
    description: [''],
    price: [null as number | null],
    unit: ['']
  })

  ngOnInit(){
    this.getProducts()
    // this.createProduct()
  }

  getProducts(){
    this.productService.findAll().subscribe({
      next: (res:any)=> {
        console.log(res)
        this.productList.set(res.data)

      },
      error: (err)=> {
        console.log(err)
      }
    })
  }
  createProduct(){}
}

