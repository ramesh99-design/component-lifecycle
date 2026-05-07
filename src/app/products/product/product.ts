import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../_services/product.service';
import { IProduct } from '../../_models/product.model';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { timeout, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product.html',
})
export class ProductComponent implements OnInit {
  product: IProduct | null = null;
  isLoading: boolean = true;
  isDeleting: boolean = false;
  productId: string = '';

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private toastr: ToastrService,
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.router.navigate(['/']);
      return;
    }
    this.productId = id;
    this.loadProduct();
  }

  private loadProduct() {
    this.isLoading = true;
    this.product = null;
    this.cdr.detectChanges();

    this.productService.getProductById(this.productId).pipe(
      timeout(10000),
      catchError((err) => {
        console.error('❌ Request failed or timed out:', err);
        return of(null);
      }),
    ).subscribe({
      next: (data) => {
        if (!data) {
          this.router.navigate(['/']);
          return;
        }
        this.product = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.isLoading = false;
        this.cdr.detectChanges();
        this.router.navigate(['/']);
      },
    });
  }

  onRefresh() {
    this.toastr.info('Refreshing product...', 'Info');
    this.loadProduct();
  }

  onEdit() {
    this.router.navigate(['/product-upsert', this.productId]);
  }

  onDelete() {
    if (!this.productId) return;
    const confirmed = window.confirm(
      `Are you sure you want to delete "${this.product?.name}"?`
    );
    if (!confirmed) return;

    this.isDeleting = true;
    this.productService.deleteProduct(this.productId).subscribe({
      next: () => {
        this.toastr.success('Product deleted successfully!', 'Success');
        this.router.navigate(['/']);
      },
      error: () => {
        this.isDeleting = false;
        // ✅ Error handled by errorInterceptor globally
      },
    });
  }

  onBack() {
    this.router.navigate(['/']);
  }
}
