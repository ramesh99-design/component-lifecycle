import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardComponent } from './product-card/product-card';
import { ProductService } from '../_services/product.service';
import { AuthService } from '../_services/authservice';
import { IProduct } from '../_models/product.model';
import { Router } from '@angular/router';
import { take } from 'rxjs';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './products.html',
})
export class ProductsComponent implements OnInit {
  products: IProduct[] = [];
  isLoading: boolean = true;
  hasError: boolean = false;
  isLoggedIn: boolean = false;

  constructor(
    private productService: ProductService,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.authService.currentUser$.pipe(take(1)).subscribe((user) => {
      if (!user) {
        this.isLoading = false;
        this.isLoggedIn = false;
        this.cdr.detectChanges();
        return;
      }
      this.isLoggedIn = true;
      this.loadProducts();
    });
  }

  loadProducts() {
    this.isLoading = true;
    this.hasError = false;
    this.products = [];
    this.cdr.detectChanges();

    this.productService.getProducts().subscribe({
      next: (data) => {
        this.isLoading = false;
        if (!data) {
          this.hasError = true;
          this.cdr.detectChanges();
          return;
        }
        this.products = Object.keys(data).map((key) => ({
          ...data[key],
          id: key,
        }));
        this.cdr.detectChanges();
      },
      error: () => {
        this.isLoading = false;
        this.hasError = true;
        this.cdr.detectChanges();
        // ✅ Error handled by errorInterceptor globally
      },
    });
  }

}
