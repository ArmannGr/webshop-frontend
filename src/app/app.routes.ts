import { Routes } from '@angular/router';
import { ProductListComponent } from './features/shop/product-list/product-list';
import { CartComponent } from './features/shop/cart/cart';
import { DashboardComponent } from './features/admin/dashboard/dashboard';

export const routes: Routes = [
    { path: '', component: ProductListComponent },
    { path: 'cart', component: CartComponent },
    { path: 'admin', component: DashboardComponent },
    { path: '**', redirectTo: '' }
];
