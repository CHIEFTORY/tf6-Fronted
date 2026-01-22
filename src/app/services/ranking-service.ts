import {inject, Injectable} from '@angular/core';

import {HttpClient} from '@angular/common/http';
import {Observable, Subject, tap} from 'rxjs';

import {Ranking} from '../model/ranking';

import {Curso} from '../model/curso';
import {enviroment} from '../../enviroments/enviroment';

@Injectable({
  providedIn: 'root'
})
export class RankingService {
  private url = enviroment.apiUrl;
  private http:HttpClient = inject(HttpClient);
  private listaCambio = new Subject<Ranking[]>();

  constructor() { }
  list():Observable<Ranking[]> {
    return this.http.get<Ranking[]>(this.url + '/Listado');
  }

  listId(id: number): Observable<Curso> {
    console.log(this.url + '/listar/' + id);
    return this.http.get<Curso>(this.url + '/listar/' + id);
  }

  insert(rankig: Ranking): Observable<any>{
    return this.http.post(this.url + "/grabar", rankig).pipe(
      tap(() => this.actualizarLista())
    );
  }

  update(ranking: Ranking): Observable<any>{
    return this.http.put(this.url + "/editar", ranking).pipe(
      tap(() => this.actualizarLista())
    );
  }

  delete(id: number): Observable<any>{
    return this.http.delete(this.url + "/eliminar/" + id).pipe(
      tap(() => this.actualizarLista())
    );
  }

  setList(listaNueva: Ranking[]) {
    this.listaCambio.next(listaNueva);
  }

  getListaCambio(): Observable<Ranking[]>{
    return this.listaCambio.asObservable();
  }

  actualizarLista(): void {
    this.list().subscribe({
      next: (data) => this.setList(data),
      error: (err) => console.error('Error actualizando lista de rankig:', err)
    });
  }

}
