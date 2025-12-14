import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { UserService } from './user.service';

@Component({
    selector: 'app-user-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule],
    template: `
    <div class="container mt-4">
      <div class="card">
        <div class="card-header bg-primary text-white">
          <h3 class="mb-0">{{ isEditMode ? 'Edit' : 'Create' }} User</h3>
        </div>
        <div class="card-body">
          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            
            <div class="mb-3">
              <label class="form-label">Username</label>
              <input type="text" class="form-control" formControlName="username" [class.is-invalid]="isFieldInvalid('username')">
              <div class="invalid-feedback">Username is required</div>
            </div>

            <div class="mb-3">
              <label class="form-label">Email</label>
              <input type="email" class="form-control" formControlName="email" [class.is-invalid]="isFieldInvalid('email')">
              <div class="invalid-feedback">Valid email is required</div>
            </div>

            <div class="mb-3" *ngIf="!isEditMode">
              <label class="form-label">Password</label>
              <input type="password" class="form-control" formControlName="password" [class.is-invalid]="isFieldInvalid('password')">
              <div class="invalid-feedback">Password is required (min 6 chars)</div>
            </div>

            <div class="mb-3">
              <label class="form-label">Role</label>
              <select class="form-select" formControlName="role">
                <option value="User">User</option>
                <option value="Admin">Admin</option>
                <option value="TechnicalAdmin">Technical Admin</option>
              </select>
            </div>

            <div class="mb-3 form-check">
              <input type="checkbox" class="form-check-input" id="isActive" formControlName="isActive">
              <label class="form-check-label" for="isActive">Active Account</label>
            </div>

             <!-- 2FA Status (Read-only or toggle if needed, usually user manages this per profile) -->
             <div class="mb-3 form-check" *ngIf="isEditMode">
                <input type="checkbox" class="form-check-input" id="isTwoFactorEnabled" formControlName="isTwoFactorEnabled">
                <label class="form-check-label" for="isTwoFactorEnabled">Two-Factor Enabled (Uncheck to reset)</label>
             </div>


            <div class="d-flex justify-content-end gap-2">
              <a routerLink="/dashboard/users" class="btn btn-secondary">Cancel</a>
              <button type="submit" class="btn btn-primary" [disabled]="form.invalid || isSubmitting">
                {{ isSubmitting ? 'Saving...' : 'Save User' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `
})
export class UserFormComponent implements OnInit {
    private fb = inject(FormBuilder);
    private userService = inject(UserService);
    private route = inject(ActivatedRoute);
    private router = inject(Router);

    form: FormGroup = this.fb.group({
        username: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        password: [''], // Required only for create
        role: ['User', Validators.required],
        isActive: [true],
        isTwoFactorEnabled: [false]
    });

    isEditMode = false;
    userId: string | null = null;
    isSubmitting = false;

    ngOnInit() {
        this.userId = this.route.snapshot.paramMap.get('id');
        if (this.userId) {
            this.isEditMode = true;
            this.form.get('password')?.removeValidators(Validators.required); // Password optional in edit
            this.userService.findOne(this.userId).subscribe(user => {
                this.form.patchValue(user);
            });
        } else {
            this.form.get('password')?.addValidators([Validators.required, Validators.minLength(6)]);
        }
        this.form.get('password')?.updateValueAndValidity();
    }

    isFieldInvalid(field: string): boolean {
        const control = this.form.get(field);
        return !!(control && control.invalid && (control.dirty || control.touched));
    }

    onSubmit() {
        if (this.form.invalid) return;

        this.isSubmitting = true;
        const userData = this.form.value;

        const request$ = this.isEditMode
            ? this.userService.update(this.userId!, userData)
            : this.userService.create(userData);

        request$.subscribe({
            next: () => {
                this.router.navigate(['/dashboard/users']);
            },
            error: (err) => {
                console.error('Error saving user', err);
                alert('Failed to save user. Please checks inputs or permissions.');
                this.isSubmitting = false;
            }
        });
    }
}
