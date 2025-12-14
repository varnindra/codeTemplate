import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-forgot-password',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule],
    template: `
    <div class="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div class="card shadow p-4" style="width: 400px;">
        <h3 class="text-center mb-4">Forgot Password</h3>
        
        <div *ngIf="submitted" class="alert alert-success">
            If an account exists with that email, we have sent a password reset link.
            <br>
            <a routerLink="/login" class="mt-2 d-block">Back to Login</a>
        </div>

        <form [formGroup]="form" (ngSubmit)="onSubmit()" *ngIf="!submitted">
            <p class="text-muted mb-3">Enter your email address to reset your password.</p>
          <div class="mb-3">
            <label class="form-label">Email Address</label>
            <input type="email" class="form-control" formControlName="email" placeholder="name@example.com">
          </div>
          <button type="submit" class="btn btn-primary w-100" [disabled]="form.invalid">Send Reset Link</button>
          <div class="mt-3 text-center">
            <a routerLink="/login" class="text-decoration-none">Back to Login</a>
          </div>
        </form>
      </div>
    </div>
  `
})
export class ForgotPasswordComponent {
    private fb = inject(FormBuilder);

    submitted = false;

    form = this.fb.group({
        email: ['', [Validators.required, Validators.email]]
    });

    onSubmit() {
        if (this.form.valid) {
            // Simulate API call
            console.log('Forgot Password requested for:', this.form.value.email);
            setTimeout(() => {
                this.submitted = true;
            }, 1000);

            // TODO: Integrate actual API when Email Module is ready
        }
    }
}
