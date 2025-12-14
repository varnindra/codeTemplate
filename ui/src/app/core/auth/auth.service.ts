import { Injectable, signal, computed, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs'; // Fix imports

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = 'http://localhost:3000/auth'; // Hardcoded for Phase 4

    // State Signals
    private _currentUser = signal<any | null>(null);

    // Computed
    public currentUser = computed(() => this._currentUser());
    public isLoggedIn = computed(() => !!this._currentUser());

    private platformId = inject(PLATFORM_ID);

    constructor(
        private http: HttpClient,
        private router: Router
    ) {
        // Hydrate state from storage if needed
        if (isPlatformBrowser(this.platformId)) {
            const token = localStorage.getItem('access_token');
            if (token) {
                // In real app, validate token or decode payload
                this._currentUser.set({ token }); // Simplified
            }
        }
    }

    login(credentials: any, rememberMe: boolean = false): Observable<any> {
        return this.http.post<any>(`${this.apiUrl}/login`, { ...credentials, rememberMe }).pipe(
            tap(response => {
                // If normal login success
                if (response.access_token) {
                    this.setSession(response);
                }
                // If 2FA required, do nothing here, component handles it
            })
        );
    }

    loginWith2fa(userId: string, token: string, rememberMe: boolean = false): Observable<any> {
        return this.http.post<any>(`${this.apiUrl}/2fa/authenticate`, { userId, token, rememberMe }).pipe(
            tap(response => this.setSession(response))
        );
    }

    generate2fa(): Observable<{ qrCodeUrl: string, secret: string }> {
        return this.http.post<{ qrCodeUrl: string, secret: string }>(`${this.apiUrl}/2fa/generate`, {});
    }

    enable2fa(token: string): Observable<any> {
        return this.http.post(`${this.apiUrl}/2fa/enable`, { token });
    }

    disable2fa(): Observable<any> {
        return this.http.post(`${this.apiUrl}/2fa/disable`, {});
    }

    getProfile(): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/profile`);
    }

    changePassword(data: any): Observable<any> {
        return this.http.post(`${this.apiUrl}/change-password`, data);
    }

    private setSession(response: any) {
        if (isPlatformBrowser(this.platformId)) {
            localStorage.setItem('access_token', response.access_token);
        }
        // Ideally decode token to get user info, for now using response if available or placeholder
        this._currentUser.set({ username: 'User', ...response });
        this.router.navigate(['/dashboard']);
    }

    logout() {
        if (isPlatformBrowser(this.platformId)) {
            localStorage.removeItem('access_token');
        }
        this._currentUser.set(null);
        this.router.navigate(['/login']);
    }

    getToken(): string | null {
        if (isPlatformBrowser(this.platformId)) {
            return localStorage.getItem('access_token');
        }
        return null;
    }
}
