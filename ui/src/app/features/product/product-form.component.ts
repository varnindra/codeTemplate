import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProductService } from './product.service';

@Component({
    selector: 'app-product-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule],
    template: `
<div class="container mt-4">
    <div class="card">
        <div class="card-header">
            <h3>{{ isEditMode ? 'Edit' : 'Create' }} Product</h3>
        </div>
        <div class="card-body">
            <form [formGroup]="form" (ngSubmit)="onSubmit()">

                <div class="mb-3">
                    <label for="name" class="form-label">Name</label>
                    <input type="text" id="name" class="form-control" formControlName="name"
                        [ngClass]="{'is-invalid': form.get('name')?.invalid && form.get('name')?.touched}">
                    <div class="invalid-feedback" *ngIf="form.get('name')?.errors?.['required']">
                        Name is required
                    </div>
                </div>

                <div class="mb-3">
                    <label for="price" class="form-label">Price</label>
                    <input type="number" id="price" class="form-control" formControlName="price"
                        [ngClass]="{'is-invalid': form.get('price')?.invalid && form.get('price')?.touched}">
                    <div class="invalid-feedback" *ngIf="form.get('price')?.errors?.['required']">
                        Price is required
                    </div>
                </div>

                <div class="mb-3">
                    <label for="description" class="form-label">Description</label>
                    <textarea id="description" class="form-control" formControlName="description"></textarea>
                </div>

                <div class="mb-3">
                    <label for="price" class="form-label">Price</label>
                    <input type="number" id="price" class="form-control" formControlName="price"
                        [ngClass]="{'is-invalid': form.get('price')?.invalid && form.get('price')?.touched}">
                    <div class="invalid-feedback" *ngIf="form.get('price')?.errors?.['required']">
                        Price is required
                    </div>
                </div>

                <div class="mb-3">
                    <label for="description" class="form-label">Description</label>
                    <textarea id="description" class="form-control" formControlName="description"></textarea>
                </div>

                <div class="mb-3 form-check">
                    <input type="checkbox" id="isActive" class="form-check-input" formControlName="isActive">
                    <label class="form-check-label" for="isActive">Active</label>
                </div>

                <div class="d-flex justify-content-end gap-2">
                    <a routerLink=".." class="btn btn-secondary">Cancel</a>
                    <button type="submit" class="btn btn-primary" [disabled]="form.invalid || isSubmitting">
                        {{ isSubmitting ? 'Saving...' : 'Save' }}
                    </button>
                </div>
            </form>
        </div>
    </div>
</div>
`
})
export class ProductFormComponent implements OnInit {
    private fb = inject(FormBuilder);
    private service = inject(ProductService);
    private route = inject(ActivatedRoute);
    private router = inject(Router);

    form: FormGroup;
    isEditMode = false;
    isSubmitting = false;
    id: string | null = null;

    constructor() {
        this.form = this.fb.group({
            name: ['', [Validators.required]],
            price: [0, [Validators.required, Validators.min(0)]],
            description: [''],
            isActive: [true]
        });
    }

    ngOnInit() {
        this.id = this.route.snapshot.paramMap.get('id');
        if (this.id) {
            this.isEditMode = true;
            this.service.findOne(this.id).subscribe(data => {
                this.form.patchValue(data);
            });
        }
    }

    onSubmit() {
        if (this.form.invalid) return;

        this.isSubmitting = true;
        const data = this.form.value;

        const request = this.isEditMode && this.id
            ? this.service.update(this.id, data)
            : this.service.create(data);

        request.subscribe({
            next: () => {
                this.router.navigate(['..'], { relativeTo: this.route });
            },
            error: (err) => {
                console.error('Error saving', err);
                this.isSubmitting = false;
            }
        });
    }
}