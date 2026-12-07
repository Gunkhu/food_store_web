import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class ProductService {
    http = inject(HttpClient)
    url = 'http://localhost:8000/api/products'
    
    // host = 'http://localhost/api'

    // getProducts(){
    //     const url = this.host + '/products'
    //     const token = localStorage.getItem('token')
    //     const headers = {Authorization: `Bearer  ${token}`}
    //     return this.http.get(url,{headers})
    // }
    findAll(){
        return this.http.get(this.url)
    }

    create(product:any){
        return this.http.post(this.url,product)
    }
}
