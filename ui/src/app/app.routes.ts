import { Routes } from '@angular/router';

import { authGuard } from './core/auth/auth.guard';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent) },
    { path: 'forgot-password', loadComponent: () => import('./features/auth/forgot-password/forgot-password.component').then(m => m.ForgotPasswordComponent) },
    {
        path: 'dashboard',
        canActivate: [authGuard],
        loadComponent: () => import('./features/layout/dashboard/dashboard.component').then(m => m.DashboardComponent),
        children: [
            { path: '', redirectTo: 'generator', pathMatch: 'full' },
            { path: 'generator', loadComponent: () => import('./features/generator/generator-ui/generator-ui.component').then(m => m.GeneratorUiComponent) },
            { path: 'users', loadComponent: () => import('./features/users/user-list.component').then(m => m.UserListComponent) },
            { path: 'users/new', loadComponent: () => import('./features/users/user-form.component').then(m => m.UserFormComponent) },
            { path: 'users/new', loadComponent: () => import('./features/users/user-form.component').then(m => m.UserFormComponent) },
            { path: 'users/edit/:id', loadComponent: () => import('./features/users/user-form.component').then(m => m.UserFormComponent) },
            { path: 'profile', loadComponent: () => import('./features/profile/profile.component').then(m => m.ProfileComponent) },
            { path: 'products', loadComponent: () => import('./features/product/product-list.component').then(m => m.ProductListComponent) },
            { path: 'products/new', loadComponent: () => import('./features/product/product-form.component').then(m => m.ProductFormComponent) },
            { path: 'products/edit/:id', loadComponent: () => import('./features/product/product-form.component').then(m => m.ProductFormComponent) },
            { path: 'home', loadComponent: () => import('./features/generator/generator-ui/generator-ui.component').then(m => m.GeneratorUiComponent) } // Placeholder
        ]
    },
    { path: '**', redirectTo: 'dashboard' }
];
