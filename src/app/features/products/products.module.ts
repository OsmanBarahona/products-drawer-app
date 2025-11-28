// src/app/features/products/products.module.ts
import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NativeScriptCommonModule, NativeScriptRouterModule } from '@nativescript/angular';

import { ProductsRoutingModule } from './products-routing.module';
import { ProductListComponent } from './components/product-list.component';
import { ProductDetailComponent } from './components/product-detail.component';

@NgModule({
  declarations: [
    ProductListComponent,
    ProductDetailComponent
  ],
  imports: [
    CommonModule,
    NativeScriptCommonModule,
    NativeScriptRouterModule,
    ProductsRoutingModule
  ],
  schemas: [NO_ERRORS_SCHEMA]
})
export class ProductsModule { }