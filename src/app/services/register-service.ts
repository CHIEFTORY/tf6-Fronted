// src/app/services/register-service.ts
import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RequestDto } from '../model/request-dto'; // Import RequestDto
import { enviroment } from '../../enviroments/enviroment'; // Import enviroment for API URL

@Injectable({
  providedIn: 'root'
})
export class RegisterService {
  private apiUrl = enviroment.apiUrl; // Get your API base URL from the environment
  private http: HttpClient = inject(HttpClient);

  constructor() { }


  register(requestDto: RequestDto): Observable<any> {
    //console.log("Enviando datos de registro a /api/register:", requestDto);
    // Add { responseType: 'text' as 'json' } to tell Angular to expect plain text
    // We use 'text' as 'json' because TypeScript might complain if you just use 'text'
    // but you still want to handle it like a success.
    return this.http.post(`${this.apiUrl}/register`, requestDto, { responseType: 'text' });
  }
}
