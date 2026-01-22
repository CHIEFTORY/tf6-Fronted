import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable, Subject} from 'rxjs';
import {Leccion} from '../model/leccion';
import {enviroment} from '../../enviroments/enviroment';


@Injectable({
  providedIn: 'root'
})
export class LeccionService {
  private url = enviroment.apiUrl;
  private http:HttpClient = inject(HttpClient);
  private listaCambio = new Subject<Leccion[]>();

  constructor() { }
  list():Observable<Leccion[]> {
    return this.http.get<Leccion[]>(this.url + "/listarLeccion");
  }

  listId(id: number): Observable<any>{
    console.log(this.url + "/leccion/" + id)
    return this.http.get<Leccion[]>(this.url + "/leccion/" + id);
  }


  insert(leccion: Leccion): Observable<any>{
    return this.http.post(this.url + "/crearLeccion", leccion);
  }
  getList() {
    return this.listaCambio.asObservable();
  }


  update(leccion: Leccion): Observable<any>{
    return this.http.put(this.url + "/editarLeccion", leccion);
  }

  delete(id: number) {
    return this.http.delete(this.url + "/leccion/" + id);
  }



  setList(listaNueva: Leccion[]) {
    this.listaCambio.next(listaNueva);
  }

  getListaCambio(): Observable<Leccion[]> {
    return this.listaCambio.asObservable();
  }


  actualizarLista(): void {
    this.list().subscribe({
      next: (data) => this.setList(data),
      error: (err) => console.error('Error actualizando lista de cursos:', err)
    });
  }

  getLeccionesByCursoId(cursoId: number): Observable<Leccion[]> {

    const url = `http://localhost:8080/api/cursos/${cursoId}/lecciones`;
    return this.http.get<Leccion[]>(url);
  }


  getLeccionesByCursoIdForUser(cursoId: number, userId: number): Observable<Leccion[]> {

    return this.http.get<Leccion[]>(`${this.url}/lecciones/curso/${cursoId}/usuario/${userId}`);
  }

  public getLeccionesByCursoIdForAuthenticatedUser(cursoId: number): Observable<Leccion[]> {
    return this.http.get<Leccion[]>(`${this.url}/lecciones/curso/${cursoId}/my-lessons`);
  }
}
