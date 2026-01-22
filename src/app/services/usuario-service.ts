import {inject, Injectable} from '@angular/core';

import {HttpClient, HttpResponse} from '@angular/common/http';
import {Observable, Subject} from 'rxjs';


import {User} from '../model/user';
import {enviroment} from '../../enviroments/enviroment';
import {Curso} from '../model/curso';
import {Leccion} from '../model/leccion';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private url = enviroment.apiUrl;
  private http: HttpClient = inject(HttpClient);
  private listaCambio = new Subject<User[]>();


  constructor() {
  }

  list(): Observable<User[]> {
    return this.http.get<User[]>(this.url + '/listarUser');
  }

  insert(user: User): Observable<any> {
    return this.http.post(this.url + "/user", user);
  }

  getUserById(id: number): Observable<User> {

    return this.http.get<User>(`${this.url}/users/${id}`);
  }

  updateUser(user: User): Observable<HttpResponse<User>> {
    return this.http.put<User>(`${this.url}/users/update`, user, {
      observe: 'response' // <-- ¡Este es el cambio clave!
    });
  }

  listId(id: number): Observable<any> {
    console.log(this.url + "/user/" + id)
    return this.http.get<User[]>(this.url + "/user/" + id);
  }

  setList(listaNueva: User[]) {
    this.listaCambio.next(listaNueva);
  }

  getListaCambio(): Observable<User[]> {
    return this.listaCambio.asObservable();
  }


  actualizarLista(): void {
    this.list().subscribe({
      next: (data) => this.setList(data),
      error: (err) => console.error('Error actualizando lista de cursos:', err)
    });
  }

  update(user: User): Observable<any> {
    return this.http.put(this.url + "/editarUser", user);
  }

  // >>> ADD THIS NEW METHOD FOR DELETION <<<
  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/users/${id}`); // Correct endpoint: /api/users/{id}
  }


}
