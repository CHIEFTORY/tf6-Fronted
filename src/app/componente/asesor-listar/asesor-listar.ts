import {Component, inject, ViewChild} from '@angular/core';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef, MatRow, MatRowDef, MatTable,
  MatTableDataSource
} from '@angular/material/table';
import {Asesor} from '../../model/asesor';
import {MatPaginator} from '@angular/material/paginator';
import {MatSort, MatSortHeader} from '@angular/material/sort';

import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {AsesorService} from '../../services/asesor-service';

import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-asesor-listar',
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
  templateUrl: './asesor-listar.html',
  styleUrl: './asesor-listar.css'
})
export class AsesorListar {

  lista : Asesor[] = [];
  displayedColumns = ['id', 'nombreCompleto', 'correo', 'telefono','dni','nombreCurso','accion01','accion02'];
  dataSource: MatTableDataSource<Asesor> = new MatTableDataSource<Asesor>();

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;


  asesorService: AsesorService = inject(AsesorService);
  private activatedRoute: ActivatedRoute = inject(ActivatedRoute);
  route: Router = inject(Router);

  ngOnInit() {
    console.log("Cargando ngOnInit.....");
    this.asesorService.getListaCambio().subscribe({
      next:(data: Asesor[]) => {
        this.dataSource.data = data;
      },
      error: (err) => console.error('Error al suscribirse a listaCambio:', err)
    });

    this.asesorService.actualizarLista();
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
    this.asesorService.list().subscribe({
      next: (data: Asesor[]) => {

        this.dataSource.data = data;
      },
      error: (error) => console.log('Error al cargar la lista:', error),
    });
  }

  deleteAsesor(id: number): void {
    if (confirm('¿Estás seguro de que quieres eliminar esta leccion? Esta acción no se puede deshacer!!')) {
      this.asesorService.delete(id).subscribe({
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




}
