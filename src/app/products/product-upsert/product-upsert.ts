import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IProduct } from '../../_models/product.model';
import { ProductService } from '../../_services/product.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { timeout, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-product-upsert',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './product-upsert.html',
  styleUrls: ['./product-upsert.css'],
})
export class ProductUpsertComponent implements OnInit {
  id: string = '';
  isEditMode: boolean = false;
  isSubmitting: boolean = false;
  isLoading: boolean = false;

  form: FormGroup = new FormGroup({
    name: new FormControl(null, Validators.required),
    brand: new FormControl(null, Validators.required),
    price: new FormControl(null, Validators.required),
    imageUrl: new FormControl(null),
    manufacturedYear: new FormControl(null, [Validators.required, Validators.maxLength(4)]),
  });

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private toastr: ToastrService,
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') ?? '';
    this.isEditMode = !!this.id;
    if (this.isEditMode) {
      this.loadProduct();
    }
  }

  private loadProduct() {
    this.isLoading = true;
    this.cdr.detectChanges();

    this.productService
      .getProductById(this.id)
      .pipe(
        timeout(10000),
        catchError((err) => {
          console.error('❌ Failed to load product:', err);
          return of(null);
        }),
      )
      .subscribe({
        next: (product) => {
          this.isLoading = false;
          this.cdr.detectChanges();
          if (!product) {
            this.onBack();
            return;
          }
          this.form.patchValue({
            name: product.name,
            brand: product.brand,
            price: product.price,
            imageUrl: product.imageUrl,
            manufacturedYear: product.manufacturedYear,
          });
          this.cdr.detectChanges();
        },
        error: () => {
          this.isLoading = false;
          this.cdr.detectChanges();
          this.onBack();
          // ✅ Error handled by errorInterceptor globally
        },
      });
  }

  onSubmit(): void {
    if (this.form.invalid || this.isSubmitting) return;
    this.isSubmitting = true;
    this.cdr.detectChanges();

    const productData: IProduct = {
      id: this.isEditMode ? this.id : Math.random().toString(),
      name: this.form.value.name,
      brand: this.form.value.brand,
      price: this.form.value.price,
      imageUrl: this.form.value.imageUrl,
      manufacturedYear: this.form.value.manufacturedYear,
    };

    if (this.isEditMode) {
      this.productService.updateProduct(this.id, productData).subscribe({
        next: () => {
          this.isSubmitting = false;
          this.toastr.success('Product updated successfully!', 'Success');
          this.router.navigate(['/product', this.id]);
        },
        error: () => {
          this.isSubmitting = false;
          // ✅ Error handled by errorInterceptor globally
        },
      });
    } else {
      this.productService.addProduct(productData).subscribe({
        next: () => {
          this.isSubmitting = false;
          this.toastr.success('Product added successfully!', 'Success');
          this.router.navigate(['/']);
        },
        error: () => {
          this.isSubmitting = false;
          // ✅ Error handled by errorInterceptor globally
        },
      });
    }
  }

  onBack() {
    if (this.isEditMode && this.id) {
      this.router.navigate(['/product', this.id]);
    } else {
      this.router.navigate(['/']);
    }
  }
}
