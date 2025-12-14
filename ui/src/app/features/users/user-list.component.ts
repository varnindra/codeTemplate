import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UserService } from './user.service';
import { User } from './user.model';

@Component({
    selector: 'app-user-list',
    standalone: true,
    imports: [CommonModule, RouterModule],
    template: `
    <div class="container mt-4">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h2>User Management</h2>
        <a routerLink="new" class="btn btn-primary">Add New User</a>
      </div>

      <div class="table-responsive">
        <table class="table table-striped table-hover align-middle">
          <thead class="table-dark">
            <tr>
              <th>Username</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>2FA</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let user of users()">
              <td>{{user.username}}</td>
              <td>{{user.email}}</td>
              <td>
                <span class="badge" [ngClass]="{
                  'bg-danger': user.role === 'TechnicalAdmin',
                  'bg-warning text-dark': user.role === 'Admin',
                  'bg-info text-dark': user.role === 'User'
                }">{{user.role}}</span>
              </td>
              <td>
                <span class="badge" [ngClass]="user.isActive ? 'bg-success' : 'bg-secondary'">
                  {{user.isActive ? 'Active' : 'Inactive'}}
                </span>
              </td>
               <td>
                <span class="badge" [ngClass]="user.isTwoFactorEnabled ? 'bg-success' : 'bg-secondary'">
                  {{user.isTwoFactorEnabled ? 'Enabled' : 'Disabled'}}
                </span>
              </td>
              <td>
                <a [routerLink]="['edit', user.id]" class="btn btn-sm btn-outline-primary me-2">Edit</a>
                <button (click)="delete(user.id)" class="btn btn-sm btn-outline-danger" [disabled]="user.isSuperAdmin">Delete</button>
              </td>
            </tr>
            <tr *ngIf="users().length === 0">
              <td colspan="6" class="text-center">No users found.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class UserListComponent implements OnInit {
    private userService = inject(UserService);
    users = signal<User[]>([]);

    ngOnInit() {
        this.loadUsers();
    }

    loadUsers() {
        this.userService.findAll().subscribe(data => this.users.set(data));
    }

    delete(id: string) {
        if (confirm('Are you sure you want to delete this user?')) {
            this.userService.delete(id).subscribe(() => this.loadUsers());
        }
    }
}
