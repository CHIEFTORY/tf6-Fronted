import {inject, Injectable} from '@angular/core';
import {Observable, Subject} from 'rxjs';
import {Curso} from '../model/curso';
import {enviroment} from '../../enviroments/enviroment';
import {HttpClient} from '@angular/common/http';
import {Asesor} from '../model/asesor';
import {Leccion} from '../model/leccion';

@Injectable({
  providedIn: 'root'
})
export class AsesorService {
  private url =enviroment.apiUrl ;
  private http: HttpClient = inject(HttpClient);
  private listaCambio = new Subject<Asesor[]>();

  constructor() { }

  list(): Observable<Asesor[]> {
    return this.http.get<Asesor[]>(this.url + '/listarAsesor');
  }

  listId(id: number): Observable<any>{
    console.log(this.url + "/asesor/" + id)
    return this.http.get<Asesor[]>(this.url + "/asesor/" + id);
  }


  insert(asesor: Asesor): Observable<any>{
    return this.http.post(this.url + "/crearAsesor", asesor);
  }
  getList() {
    return this.listaCambio.asObservable();
  }


  update(asesor: Asesor): Observable<any>{
    return this.http.put(this.url + "/editarAsesor", asesor);
  }

  delete(id: number) {
    return this.http.delete(this.url + "/asesor/" + id);
  }



  setList(listaNueva: Asesor[]) {
    this.listaCambio.next(listaNueva);
  }

  getListaCambio(): Observable<Asesor[]> {
    return this.listaCambio.asObservable();
  }


  actualizarLista(): void {
    this.list().subscribe({
      next: (data) => this.setList(data),
      error: (err) => console.error('Error actualizando lista de cursos:', err)
    });
  }
}
