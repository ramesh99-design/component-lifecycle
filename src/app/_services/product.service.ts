import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IProduct } from '../_models/product.model';

const baseUrl = 'https://angular-d3d35-default-rtdb.firebaseio.com';

@Injectable({ providedIn: 'root' })
export class ProductService {
  constructor(private http: HttpClient) {}

  getProducts() {
    return this.http.get<{ [key: string]: IProduct }>(`${baseUrl}/products.json`);
  }

  getProductById(id: string) {
    return this.http.get<IProduct>(`${baseUrl}/products/${id}.json`);
  }

  addProduct(product: IProduct) {
    return this.http.post(`${baseUrl}/products.json`, product);
  }

  updateProduct(id: string, product: IProduct) {
    return this.http.put(`${baseUrl}/products/${id}.json`, product);
  }

  deleteProduct(id: string) {
    return this.http.delete(`${baseUrl}/products/${id}.json`);
  }
}
