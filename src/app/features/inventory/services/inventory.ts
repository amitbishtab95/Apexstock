import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, delay } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class InventoryService {
   private http = inject(HttpClient);

   private readonly API_URL = 'assets/data/products.json';

   getProducts(): Observable<Product[]>{
    return this.http.get<Product[]>(this.API_URL).pipe(delay(1000));
   }
}
