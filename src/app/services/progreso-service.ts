import {inject, Injectable} from '@angular/core';
import {enviroment} from '../../enviroments/enviroment';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {Observable, Subject} from 'rxjs';
import {Curso} from '../model/curso';
import {Progreso} from '../model/progreso';

@Injectable({
  providedIn: 'root'
})
export class ProgresoService {

  private url =enviroment.apiUrl ;
  private http: HttpClient = inject(HttpClient);
  private listaCambio = new Subject<Progreso[]>();

  constructor() { }

  list(): Observable<Progreso[]> {
    return this.http.get<Progreso[]>(this.url + '/listarProgreso');
  }


  listId(id: number): Observable<any>{
    console.log(this.url + "/progreso/" + id)
    return this.http.get<Progreso[]>(this.url + "/progreso/" + id);
  }


  insert(progreso: Progreso): Observable<any>{
    return this.http.post(this.url + "/registrarProgreso", progreso);
  }


  update(progreso: Progreso): Observable<any>{
    return this.http.put(this.url + "/editarProgreso", progreso);
  }

  delete(id: number) {
    return this.http.delete(this.url + "/progreso/" + id);
  }



  setList(listaNueva: Progreso[]) {
    this.listaCambio.next(listaNueva);
  }

  getListaCambio(): Observable<Progreso[]> {
    return this.listaCambio.asObservable();
  }


  actualizarLista(): void {
    this.list().subscribe({
      next: (data) => this.setList(data),
      error: (err) => console.error('Error actualizando lista de progresos:', err)
    });
  }

  filterProgressByUsername(username: string): Observable<Progreso[]> {
    const params = new HttpParams().set('username', username);
    return this.http.get<Progreso[]>(`${this.url}/filtrarProgreso/filterByUsername`, { params });
  }

  markCourseAsCompleted(progresoId: number): Observable<any> {
    const token = localStorage.getItem('jwt'); // Asume que guardas el token JWT aquí
    let headers = new HttpHeaders();
    if (token) {
      headers = headers.set('Authorization', 'Bearer ' + token);
    }

    // Llama al nuevo endpoint del backend
    return this.http.put(`${this.url}/progreso/${progresoId}/completar`, null, { headers });
    // Enviamos 'null' como body porque el estado se actualiza en el backend
    // mediante la lógica del endpoint y no se necesita un DTO en el request body.
  }
}
