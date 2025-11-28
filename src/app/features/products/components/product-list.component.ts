// src/app/features/products/components/product-list.component.ts
import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { DataService } from '../../../core/services/data.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'ns-products-list',
  templateUrl: './product-list.component.html'
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  isLoading: boolean = true;

  constructor(
    private dataService: DataService,
    private router: RouterExtensions
  ) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.dataService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.isLoading = false;
        this.products = [];
      }
    });
  }

  onProductTap(product: Product): void {
    this.router.navigate(['/products', product.id]);
  }
}