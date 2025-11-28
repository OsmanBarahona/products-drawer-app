// src/app/features/products/components/product-detail.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { isAndroid } from '@nativescript/core';
import { DataService } from '../../../core/services/data.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'ns-product-detail',
  templateUrl: './product-detail.component.html'
})
export class ProductDetailComponent implements OnInit {
  product: Product | undefined;
  platformSpecificValue: string = '';

  constructor(
    private route: ActivatedRoute,
    private dataService: DataService
  ) { }

  ngOnInit(): void {
    this.setPlatformSpecificValue();
    this.loadProduct();
  }

  private setPlatformSpecificValue(): void {
    if (isAndroid) {
      this.platformSpecificValue = '🔸 Versión Android';
    } else {
      this.platformSpecificValue = '🔹 Versión iOS';
    }
  }

  private loadProduct(): void {
    const productId = +this.route.snapshot.params['id'];
    this.dataService.getProductById(productId).subscribe({
      next: (product) => {
        this.product = product;
      },
      error: (error) => {
        console.error('Error loading product:', error);
      }
    });
  }
}