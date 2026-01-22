// src/app/services/role-service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { enviroment } from '../../enviroments/enviroment';
import { Role } from '../model/role';

@Injectable({
  providedIn: 'root'
})
export class RoleService {
  private url = enviroment.apiUrl;
  private http: HttpClient = inject(HttpClient);

  constructor() { }

  listRoles(): Observable<Role[]> {
    return this.http.get<Role[]>(`${this.url}/listRoles`);
  }
  // You might add methods for assign/remove roles if you create separate endpoints
  // assignRole(userId: number, roleName: string): Observable<any> {
  //   return this.http.post(`${this.url}/users/${userId}/roles/${roleName}`, {});
  // }
  // removeRole(userId: number, roleName: string): Observable<any> {
  //   return this.http.delete(`${this.url}/users/${userId}/roles/${roleName}`);
  // }
}
