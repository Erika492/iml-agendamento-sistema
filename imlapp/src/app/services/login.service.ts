import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private baseUrl = 'https://imlapi.onrender.com';
  constructor(private http: HttpClient) {}

  login(username: string, password: string, token?: string): Observable<any> {

    const body = { username, password };
    return this.http.post(`${this.baseUrl}/login`, body);
  }
}
