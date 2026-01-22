import {Component, inject, ViewChild} from '@angular/core';
import {Curso} from '../../model/curso';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef, MatRow, MatRowDef, MatTable,
  MatTableDataSource
} from '@angular/material/table';
import {Leccion} from '../../model/leccion';
import {MatPaginator} from '@angular/material/paginator';
import {MatSort, MatSortHeader} from '@angular/material/sort';
import {CursoService} from '../../services/curso-service';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {LeccionService} from '../../services/leccion-service';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-leccion-listar-component',
  imports: [
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatHeaderCell,
    MatHeaderRow,
    MatHeaderRowDef,
    MatPaginator,
    MatRow,
    MatRowDef,
    MatSort,
    MatSortHeader,
    MatTable,
    MatHeaderCellDef,
    MatButton,
    RouterLink
  ],
  templateUrl: './leccion-listar-component.html',
  styleUrl: './leccion-listar-component.css'
})
export class LeccionListarComponent {

  lista : Leccion[] = [];
  displayedColumns = ['id', 'titulo', 'contenido', 'videoUrl','nombreCurso','accion01','accion02'];
  dataSource: MatTableDataSource<Leccion> = new MatTableDataSource<Leccion>();

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  leccionService: LeccionService = inject(LeccionService);
  private activatedRoute: ActivatedRoute = inject(ActivatedRoute);
  route: Router = inject(Router);

  ngOnInit() {
    console.log("Cargando ngOnInit.....");
    this.leccionService.getListaCambio().subscribe({
      next:(data: Leccion[]) => {
        this.dataSource.data = data;
      },
      error: (err) => console.error('Error al suscribirse a listaCambio:', err)
    });

    this.leccionService.actualizarLista();
  }


  ngAfterViewInit() {
    if (this.dataSource) {
      this.dataSource.sort = this.sort;
      this.dataSource.paginator = this.paginator;
    }
  }



  constructor() {
    console.log('cursoListarComponent constructor');
  }

  loadLista(){
    this.leccionService.list().subscribe({
      next: (data: Leccion[]) => {

        this.dataSource.data = data;
      },
      error: (error) => console.log('Error al cargar la lista:', error),
    });
  }

  deleteLeccion(id: number): void {
    if (confirm('¿Estás seguro de que quieres eliminar esta leccion? Esta acción no se puede deshacer!!')) {
      this.leccionService.delete(id).subscribe({
        next: () => {
          console.log('Leccion eliminado exitosamente:', id);
          this.dataSource.data = this.dataSource.data.filter(p => p.id !== id);
        },
        error: (error) => {
          console.error('Error al eliminar leccion:', error);
        }
      });
    }
  }


  cargarLeccionesPorCurso(id: number): void {

    this.leccionService.getLeccionesByCursoId(id).subscribe({
      next: (data: Leccion[]) => {
        this.dataSource.data = data;
        console.log(`Lecciones cargadas para el curso ${id}:`, data);
      },
      error: (err: any) => {
        console.error('Error al cargar las lecciones del curso:', err);

      }
    });
  }

}
