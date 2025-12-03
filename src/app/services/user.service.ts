import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { User } from '../models/user.models';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:3000/api/users';

  constructor(private http: HttpClient) { }

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl).pipe(catchError(this.handleError));
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`).pipe(catchError(this.handleError));
  }

  // Gunakan `any` untuk create agar tidak error type — atau pastikan payload lengkap
  createUser(user: any): Observable<User> {
    return this.http.post<User>(this.apiUrl, user).pipe(catchError(this.handleError));
  }

  updateUser(id: number, user: Partial<User>): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${id}`, user).pipe(catchError(this.handleError));
  }

  softDeleteUser(id: number, deletedBy: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, {
      body: { deleted_by: deletedBy }
    }).pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    let errorMsg = 'Terjadi kesalahan jaringan atau server.';
    if (error.error instanceof ErrorEvent) {
      errorMsg = `Error: ${error.error.message}`;
    } else {
      errorMsg = `Error ${error.status}: ${error.message}`;
      if (error.error?.message) errorMsg = error.error.message;
    }
    console.error('HTTP Error:', errorMsg);
    return throwError(() => errorMsg);
  }
}