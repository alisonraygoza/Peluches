import { Routes } from '@angular/router';
import { ProductListComponent } from "./product-list/product-list";
export const routes: Routes = [
    {path:'product-list', component:ProductListComponent},
    {path:'', redirectTo: '/product-list', pathMatch:'full'}
];