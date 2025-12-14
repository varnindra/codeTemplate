import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="d-flex" id="wrapper">
      <!-- Sidebar -->
      <div class="bg-dark border-end" id="sidebar-wrapper" style="min-width: 250px; min-height: 100vh;">
        <div class="sidebar-heading text-white text-center py-4 fs-4 fw-bold">Catalyst</div>
        <div class="list-group list-group-flush">
          <a routerLink="/dashboard/home" class="list-group-item list-group-item-action bg-dark text-white p-3">Home</a>
          <a routerLink="/dashboard/users" class="list-group-item list-group-item-action bg-dark text-white p-3">Users</a>
          <a routerLink="/dashboard/products" class="list-group-item list-group-item-action bg-dark text-white p-3">Products</a>
          <a routerLink="/generator" class="list-group-item list-group-item-action bg-dark text-white p-3">Code Generator</a>
          <a (click)="logout()" class="list-group-item list-group-item-action bg-dark text-white p-3 cursor-pointer">Logout</a>
        </div>
      </div>
      <!-- Page Content -->
      <div id="page-content-wrapper" class="w-100">
        <nav class="navbar navbar-expand-lg navbar-light bg-light border-bottom px-4">
            <span class="navbar-text ms-auto">
                User: <a routerLink="/dashboard/profile" class="text-decoration-none fw-bold">{{ authService.currentUser()?.username }}</a>
            </span>
        </nav>
        <div class="container-fluid p-4">
            <router-outlet></router-outlet>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent {
  authService = inject(AuthService);

  logout() {
    this.authService.logout();
  }
}
