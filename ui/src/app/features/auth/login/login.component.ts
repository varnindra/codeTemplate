import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; // Standalone
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div class="card shadow p-4" style="width: 400px;">
        <h3 class="text-center mb-4">Sign In</h3>
        
        <!-- Step 1: Username/Password -->
        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" *ngIf="!requiresTwoFactor">
          <div class="mb-3">
            <label class="form-label">Username</label>
            <input type="text" class="form-control" formControlName="username" placeholder="Enter username">
          </div>
          <div class="mb-3">
            <label class="form-label">Password</label>
            <input type="password" class="form-control" formControlName="password" placeholder="Enter password">
          </div>
          <button type="submit" class="btn btn-primary w-100" [disabled]="loginForm.invalid">Login</button>
          <div class="mt-3 text-center">
            <a routerLink="/forgot-password" class="text-decoration-none">Forgot Password?</a>
          </div>
        </form>

        <!-- Step 2: 2FA Code -->
        <form [formGroup]="twoFactorForm" (ngSubmit)="onTwoFactorSubmit()" *ngIf="requiresTwoFactor">
          <div class="alert alert-info">
            Two-Factor Authentication required. Please enter code from your app.
          </div>
          <div class="mb-3">
            <label class="form-label">Authentication Code</label>
            <input type="text" class="form-control" formControlName="token" placeholder="000000" maxlength="6">
          </div>
          <button type="submit" class="btn btn-primary w-100" [disabled]="twoFactorForm.invalid">Verify</button>
          <button type="button" class="btn btn-link w-100 mt-2" (click)="requiresTwoFactor = false">Back to Login</button>
        </form>

      </div>
    </div>
  `
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);

  requiresTwoFactor = false;
  tempUserId = '';

  loginForm: FormGroup = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  twoFactorForm: FormGroup = this.fb.group({
    token: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6)]]
  });

  onSubmit() {
    if (this.loginForm.valid) {
      this.authService.login(this.loginForm.value).subscribe({
        next: (res) => {
          if (res.requiresTwoFactor) {
            this.requiresTwoFactor = true;
            this.tempUserId = res.userId;
          }
          // else handled by authService redirect
        },
        error: (err) => {
          console.error('Login Error:', err);
          alert('Login failed: ' + (err.error?.message || err.statusText || 'Unknown Error'));
        }
      });
    }
  }

  onTwoFactorSubmit() {
    if (this.twoFactorForm.valid) {
      this.authService.loginWith2fa(this.tempUserId, this.twoFactorForm.value.token).subscribe({
        next: () => console.log('2FA Login Success'),
        error: (err) => {
          console.error('2FA Failed', err);
          alert('Invalid Code');
        }
      });
    }
  }
}
