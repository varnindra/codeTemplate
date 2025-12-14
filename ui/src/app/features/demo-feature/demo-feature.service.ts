import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DemoFeature } from './demo-feature.model';
import { environment } from '../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class DemoFeatureService {
    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/demo-feature`;

    findAll(): Observable<DemoFeature[]> {
        return this.http.get<DemoFeature[]>(this.apiUrl);
    }

    findOne(id: string): Observable<DemoFeature> {
        return this.http.get<DemoFeature>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<DemoFeature>): Observable<DemoFeature> {
        return this.http.post<DemoFeature>(this.apiUrl, data);
    }

    update(id: string, data: Partial<DemoFeature>): Observable<DemoFeature> {
        return this.http.patch<DemoFeature>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}