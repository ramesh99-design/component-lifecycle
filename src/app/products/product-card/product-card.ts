import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IProduct } from '../../_models/product.model';
import { Router } from '@angular/router';
import { CardStyleDirective } from '../../_directives/card-style.directive'; // Add this import

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, CardStyleDirective], // Add to imports
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.css']
})
export class ProductCardComponent {
  @Input() product!: IProduct;

  constructor(private router: Router) {}

  onView(Id: string) {
    this.router.navigate(['/product', Id]);
  }
}
