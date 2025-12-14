import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from './product.service';
import { Product } from './product.model';

@Component({
selector: 'app-product-list',
standalone: true,
imports: [CommonModule, RouterModule],
template: `
<div class="container mt-4">
    <div class="d-flex justify-content-between align-items-center mb-3">
        <h2>Product List</h2>
        <a routerLink="new" class="btn btn-primary">Add New</a>
    </div>

    <table class="table table-striped table-hover">
        <thead class="table-dark">
            <tr>
                <th>Name</th>
                <th>Active</th>
                <th>Created At</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            <tr *ngFor="let item of items()">
                <td>{{item.name}}</td>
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
                <td colspan="4" class="text-center">No records found.</td>
            </tr>
        </tbody>
    </table>
</div>
`
})
export class ProductListComponent implements OnInit {
private service = inject(ProductService);
items = signal<Product[]>([]);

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