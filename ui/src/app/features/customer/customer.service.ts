import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Customer } from './customer.model';
import { environment } from '../../../environments/environment';

@Injectable({
providedIn: 'root'
})
export class CustomerService {
private http = inject(HttpClient);
private apiUrl = `${environment.apiUrl}/customer`;

findAll(): Observable<Customer[]> {
    return this.http.get<Customer[]>(this.apiUrl);
        }

        findOne(id: string): Observable<Customer> {
            return this.http.get<Customer>(`${this.apiUrl}/${id}`);
                }

                create(data: Partial<Customer>): Observable<Customer> {
                        return this.http.post<Customer>(this.apiUrl, data);
                            }

                            update(id: string, data: Partial<Customer>): Observable<Customer> {
                                    return this.http.patch<Customer>(`${this.apiUrl}/${id}`, data);
                                        }

                                        delete(id: string): Observable<void> {
                                            return this.http.delete<void>(`${this.apiUrl}/${id}`);
                                                }
                                                }