import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class ProductService {
    http = inject(HttpClient)
    host = 'http://localhost/api'

    getProducts(){
        const url = this.host + '/products'
        const token = localStorage.getItem('token')
        const headers = {Authorization: `Bearer  ${token}`}
        return this.http.get(url,{headers})
    }
}
