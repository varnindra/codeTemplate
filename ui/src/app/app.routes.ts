import { Routes } from '@angular/router';

import { authGuard } from './core/auth/auth.guard';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent) },
    {
        path: 'dashboard',
        canActivate: [authGuard],
        loadComponent: () => import('./features/layout/dashboard/dashboard.component').then(m => m.DashboardComponent),
        children: [
            { path: '', redirectTo: 'generator', pathMatch: 'full' },
            { path: 'generator', loadComponent: () => import('./features/generator/generator-ui/generator-ui.component').then(m => m.GeneratorUiComponent) },
            { path: 'home', loadComponent: () => import('./features/generator/generator-ui/generator-ui.component').then(m => m.GeneratorUiComponent) } // Placeholder
        ]
    },
    { path: '**', redirectTo: 'dashboard' }
];
