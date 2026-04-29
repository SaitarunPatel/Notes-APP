import { Routes } from '@angular/router';
import { Login } from './Shared/components/login/login';

export const routes: Routes = [
    {
        path: 'login',
        component: Login
    },
    {
        path: 'home',
        loadChildren: () => import('./Home/home.module').then(child => child.HomeModule)
    },
    {
        path: '**',
        redirectTo: 'login'
    }
];
