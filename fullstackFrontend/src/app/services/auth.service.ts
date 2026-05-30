import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  apiUrl ="http://127.0.0.1:8000/api"
  constructor(private http: HttpClient) { }

  signup(data: any): Observable<any>{
    return this.http.post(
      `${this.apiUrl}/signup/`,
      data
    );
  }


  getUsers(): Observable<any>{
    return this.http.get(
      `${this.apiUrl}/users/`
    )
  }
}
