import { Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { Observable } from 'rxjs';


@Service()
export class ProductService {

    private readonly http = inject(HttpClient);

    private productsUrl = 'http://localhost:8080/api/products';


    getProducts(): Observable<Product[]>{
        return this.http.get<Product[]>(this.productsUrl);
    }

    getProductById(id: number): Observable<Product> {
        return this.http.get<Product>(`${this.productsUrl}/${id}`);
    }
}
