// src/app/core/services/data.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Product } from '../../features/products/models/product.model';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Laptop Gaming',
      description: 'Laptop para gaming de alta performance',
      price: 1200,
      category: 'Tecnología',
      inStock: true
    },
    {
      id: 2,
      name: 'Smartphone',
      description: 'Teléfono inteligente última generación',
      price: 800,
      category: 'Tecnología',
      inStock: true
    },
    {
      id: 3,
      name: 'Auriculares Bluetooth',
      description: 'Auriculares inalámbricos con cancelación de ruido',
      price: 150,
      category: 'Audio',
      inStock: false
    }
  ];

  constructor() { }

  getProducts(): Observable<Product[]> {
    return of(this.products);
  }

  getProductById(id: number): Observable<Product | undefined> {
    const product = this.products.find(p => p.id === id);
    return of(product);
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    const filtered = this.products.filter(p => p.category === category);
    return of(filtered);
  }
}