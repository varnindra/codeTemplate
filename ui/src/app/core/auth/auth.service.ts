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

    login(credentials: any): Observable<any> {
        return this.http.post<any>(`${this.apiUrl}/login`, credentials).pipe(
            tap(response => {
                if (response.access_token) {
                    if (isPlatformBrowser(this.platformId)) {
                        localStorage.setItem('access_token', response.access_token);
                    }
                    this._currentUser.set({ ...response, token: response.access_token });
                    this.router.navigate(['/dashboard']);
                }
            })
        );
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
