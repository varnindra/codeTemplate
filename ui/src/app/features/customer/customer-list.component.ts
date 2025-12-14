import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CustomerService } from './customer.service';
import { Customer } from './customer.model';

@Component({
selector: 'app-customer-list',
standalone: true,
imports: [CommonModule, RouterModule],
template: `
<div class="container mt-4">
    <div class="d-flex justify-content-between align-items-center mb-3">
        <h2>Customer List</h2>
        <a routerLink="new" class="btn btn-primary">Add New</a>
    </div>

    <table class="table table-striped table-hover">
        <thead class="table-dark">
            <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>IsVip</th>
                <th>Active</th>
                <th>Created At</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            <tr *ngFor="let item of items()">
                <td>{{item.name}}</td>
                <td>
                    {{item.email}}
                </td>
                <td>
                    {{item.age}}
                </td>
                <td>
                    {{item.isVIP ? 'Yes' : 'No'}}
                </td>
                <td>
                    <span class="badge" [ngClass]="item.isActive ? 'bg-success' : 'bg-danger'">
                        {{item.isActive ? 'Yes' : 'No'}}
                    </span>
                </td>
                <td>{{item.createdAt | date:'short'}}</td>
                <td>
                    <a [routerLink]="['edit', item.id]" class="btn btn-sm btn-outline-primary me-2">Edit</a>
                    <button (click)="delete(item.id)" class="btn btn-sm btn-outline-danger">Delete</button>
                </td>
            </tr>
            <tr *ngIf="items().length === 0">
                <td colspan="5" class="text-center">No records found.</td>
            </tr>
        </tbody>
    </table>
</div>
`
})
export class CustomerListComponent implements OnInit {
private service = inject(CustomerService);
items = signal<Customer[]>([]);

    ngOnInit() {
    this.loadItems();
    }

    loadItems() {
    this.service.findAll().subscribe(data => this.items.set(data));
    }

    delete(id: string) {
    if (confirm('Are you sure you want to delete this item?')) {
    this.service.delete(id).subscribe(() => this.loadItems());
    }
    }
    }