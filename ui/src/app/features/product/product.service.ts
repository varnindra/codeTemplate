import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from './product.model';
import { environment } from '../../../environments/environment';

@Injectable({
providedIn: 'root'
})
export class ProductService {
private http = inject(HttpClient);
private apiUrl = `${environment.apiUrl}/product`;

findAll(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
        }

        findOne(id: string): Observable<Product> {
            return this.http.get<Product>(`${this.apiUrl}/${id}`);
                }

                create(data: Partial<Product>): Observable<Product> {
                        return this.http.post<Product>(this.apiUrl, data);
                            }

                            update(id: string, data: Partial<Product>): Observable<Product> {
                                    return this.http.patch<Product>(`${this.apiUrl}/${id}`, data);
                                        }

                                        delete(id: string): Observable<void> {
                                            return this.http.delete<void>(`${this.apiUrl}/${id}`);
                                                }
                                                }