import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { ProductList } from './pages/product-list/product-list';
import { ProductDetailsPage } from './pages/product-details-page/product-details-page';
import { Myorder } from './pages/myorder/myorder';

export const routes: Routes = [
    {
        path:'',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path:'home',
        component: Home
    },
    {
        path:'login',
        component:Login
    },
    {
        path:'produts',
        component:ProductList
    },
     {
        path:'open-product/:id',
        component: ProductDetailsPage
    },
    {
        path:'my-orders',
        component: Myorder
    } 
];
