import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsComponent } from '../../products/products';
import { Hero } from '../hero/hero';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ProductsComponent, Hero],   // ✅ VERY IMPORTANT
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {}
