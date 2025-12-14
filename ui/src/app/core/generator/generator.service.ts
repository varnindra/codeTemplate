import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})
export class GeneratorService {
    private apiUrl = 'http://localhost:3000/generator';

    constructor(private http: HttpClient) { }

    generateResource(name: string, fields?: string) {
        return this.http.post<any>(`${this.apiUrl}/resource`, { name, fields });
    }
}
