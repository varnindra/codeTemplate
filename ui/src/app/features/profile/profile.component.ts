import { Component, inject, signal } from '@angular/core';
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
                <button class="btn btn-primary" (click)="generateQr()" *ngIf="!is2faEnabled()">Setup 2FA</button>
                <div class="alert alert-success mt-2" *ngIf="is2faEnabled()">
                    Your account is secured with Google Authenticator.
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
    </div>
  `
})
export class ProfileComponent {
    private authService = inject(AuthService);
    private fb = inject(FormBuilder);

    qrCodeUrl = signal<string | null>(null);
    is2faEnabled = signal<boolean>(false); // Ideally fetch this from user profile API

    verifyForm: FormGroup = this.fb.group({
        token: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6)]]
    });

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

    cancelSetup() {
        this.qrCodeUrl.set(null);
    }
}
