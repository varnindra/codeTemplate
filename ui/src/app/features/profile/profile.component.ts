import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/auth/auth.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
    selector: 'app-profile',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    template: `
    <div class="container mt-4">
      <h2>My Profile</h2>
      <div class="card mt-3">
        <div class="card-header">Two-Factor Authentication (2FA)</div>
        <div class="card-body">
            
            <div *ngIf="!qrCodeUrl()">
                <p>Status: <strong>{{ is2faEnabled() ? 'Enabled' : 'Disabled' }}</strong></p>
                <div *ngIf="!is2faEnabled()">
                    <button class="btn btn-primary" (click)="generateQr()">Setup 2FA</button>
                </div>
                <div *ngIf="is2faEnabled()">
                    <div class="alert alert-success mt-2">
                        Your account is secured with Google Authenticator.
                    </div>
                    <button class="btn btn-danger mt-2" (click)="disable2fa()">Disable 2FA</button>
                </div>
            </div>

            <div *ngIf="qrCodeUrl()">
                <div class="alert alert-warning">
                    1. Scan this QR Code with Google Authenticator.<br>
                    2. Enter the 6-digit code below to verify.
                </div>
                <div class="text-center mb-3">
                    <img [src]="qrCodeUrl()" alt="QR Code" class="img-fluid border p-2">
                </div>
                
                <form [formGroup]="verifyForm" (ngSubmit)="verifyAndEnable()">
                    <div class="input-group mb-3" style="max-width: 300px; margin: 0 auto;">
                        <input type="text" class="form-control" formControlName="token" placeholder="Enter 6-digit code" maxlength="6">
                        <button class="btn btn-success" type="submit" [disabled]="verifyForm.invalid">Enable</button>
                    </div>
                </form>
                <button class="btn btn-link" (click)="cancelSetup()">Cancel</button>
            </div>

        </div>
      </div>

      <div class="card mt-4 mb-4">
        <div class="card-header">Change Password</div>
        <div class="card-body">
            <form [formGroup]="passwordForm" (ngSubmit)="onChangePassword()">
                <div class="mb-3">
                    <label class="form-label">Current Password</label>
                    <input type="password" class="form-control" formControlName="currentPassword">
                </div>
                <div class="mb-3">
                    <label class="form-label">New Password</label>
                    <input type="password" class="form-control" formControlName="newPassword">
                </div>
                 <div class="mb-3">
                    <label class="form-label">Confirm New Password</label>
                    <input type="password" class="form-control" formControlName="confirmPassword">
                </div>
                <button type="submit" class="btn btn-warning" [disabled]="passwordForm.invalid">Change Password</button>
            </form>
        </div>
      </div>

    </div>
  `
})
export class ProfileComponent implements OnInit {
    private authService = inject(AuthService);
    private fb = inject(FormBuilder);

    ngOnInit() {
        this.authService.getProfile().subscribe({
            next: (user) => {
                this.is2faEnabled.set(!!user.isTwoFactorEnabled);
            },
            error: (err) => console.error('Failed to fetch profile', err)
        });
    }

    qrCodeUrl = signal<string | null>(null);
    is2faEnabled = signal<boolean>(false); // Ideally fetch this from user profile API

    verifyForm: FormGroup = this.fb.group({
        token: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6)]]
    });

    passwordForm: FormGroup = this.fb.group({
        currentPassword: ['', Validators.required],
        newPassword: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', Validators.required]
    }); // Add custom validator for match if needed

    generateQr() {
        this.authService.generate2fa().subscribe({
            next: (res) => {
                this.qrCodeUrl.set(res.qrCodeUrl);
            },
            error: (err) => alert('Failed to generate QR Code')
        });
    }

    verifyAndEnable() {
        if (this.verifyForm.valid) {
            this.authService.enable2fa(this.verifyForm.value.token).subscribe({
                next: () => {
                    alert('2FA Enabled Successfully!');
                    this.is2faEnabled.set(true);
                    this.qrCodeUrl.set(null);
                },
                error: (err) => {
                    alert('Invalid Code. Please try again.');
                }
            });
        }
    }

    disable2fa() {
        if (confirm('Are you sure you want to disable 2FA?')) {
            this.authService.disable2fa().subscribe({
                next: () => {
                    alert('2FA Disabled Successfully!');
                    this.is2faEnabled.set(false);
                },
                error: (err) => alert('Failed to disable 2FA')
            });
        }
    }

    onChangePassword() {
        if (this.passwordForm.valid) {
            const val = this.passwordForm.value;
            if (val.newPassword !== val.confirmPassword) {
                alert('New passwords do not match');
                return;
            }

            this.authService.changePassword({
                currentPassword: val.currentPassword,
                newPassword: val.newPassword
            }).subscribe({
                next: () => {
                    alert('Password Changed Successfully');
                    this.passwordForm.reset();
                },
                error: (err) => alert(err.error?.message || 'Failed to change password')
            });
        }
    }

    cancelSetup() {
        this.qrCodeUrl.set(null);
    }
}
