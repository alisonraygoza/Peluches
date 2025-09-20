/*import { Routes } from '@angular/router';
import { ProductListComponent } from "./product-list/product-list";
export const routes: Routes = [
    {path:'product-list', component:ProductListComponent},
    {path:'', redirectTo: '/product-list', pathMatch:'full'}
];*/
import { Routes } from '@angular/router';
import { ProductListComponent } from './product-list/product-list';
import { CarritoComponent } from './carrito/carrito';

export const routes: Routes = [
  { path: '', component: ProductListComponent},
  { path: 'carrito', component: CarritoComponent }
];