import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject, tap } from 'rxjs';
import { enviroment } from '../../enviroments/enviroment';
import { Curso } from '../model/curso';

@Injectable({
  providedIn: 'root'
})
export class CursoService {

  private url =enviroment.apiUrl ;
  private http: HttpClient = inject(HttpClient);
  private listaCambio = new Subject<Curso[]>();

  constructor() { }


  list(): Observable<Curso[]> {
    return this.http.get<Curso[]>(this.url + '/listarCurso');
  }


  listId(id: number): Observable<any>{
    console.log(this.url + "/curso/" + id)
    return this.http.get<Curso[]>(this.url + "/curso/" + id);
  }


  insert(curso: Curso): Observable<any>{
    return this.http.post(this.url + "/registrarCurso", curso);
  }


  update(curso: Curso): Observable<any>{
    return this.http.put(this.url + "/editarCurso", curso);
  }

  delete(id: number) {
    return this.http.delete(this.url + "/curso/" + id);
  }



  setList(listaNueva: Curso[]) {
    this.listaCambio.next(listaNueva);
  }

  getListaCambio(): Observable<Curso[]> {
    return this.listaCambio.asObservable();
  }


  actualizarLista(): void {
    this.list().subscribe({
      next: (data) => this.setList(data),
      error: (err) => console.error('Error actualizando lista de cursos:', err)
    });
  }
}
