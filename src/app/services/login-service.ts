// src/app/services/login-service.ts (Solo la parte del método login)

import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {RequestDto} from '../model/request-dto';
import {map, Observable} from 'rxjs';
import {enviroment} from '../../enviroments/enviroment';
import {ResponseDto} from "../model/response-dto"; // Asegúrate de importar ResponseDto

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private url = enviroment.apiUrl;
  private http: HttpClient = inject(HttpClient);

  constructor() { }

  login(requestDto: RequestDto): Observable<ResponseDto> { // Tipar la respuesta como ResponseDto
    //console.log("Enviando:", requestDto)
    return this.http.post<ResponseDto>(this.url + "/authenticate", requestDto, // Tipar el post
      {observe: 'response'}).pipe(map((response) => {
        const body = response.body;
        //console.log("Body:", body); // Verifica aquí que body contiene el userId
        const headers = response.headers;
        const bearerToken = headers.get('Authorization')!;
        const token = bearerToken.replace('Bearer ', '');

        localStorage.setItem('token', token);

        // Si el backend devuelve userId en el cuerpo, guárdalo también
        if (body && body.userId) {
          localStorage.setItem('currentUserId', body.userId.toString()); // Guarda el ID del usuario
        }

        //console.log("Authorization:", bearerToken);
        return body!; // Retorna el body completo (incluyendo userId si existe)
      }
    ));
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // Nuevo método para obtener el ID del usuario
  getCurrentUserId(): number | null {
    const userId = localStorage.getItem('currentUserId');
    return userId ? parseInt(userId, 10) : null;
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUserId'); // Limpia también el ID al cerrar sesión
  }
}
