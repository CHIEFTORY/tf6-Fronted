import {Component, inject, ViewChild, OnInit, AfterViewInit} from '@angular/core';

import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow, MatRowDef,
  MatTable, MatTableDataSource
} from '@angular/material/table';
import {MatPaginator} from '@angular/material/paginator';
import {MatSort, MatSortHeader} from '@angular/material/sort';
import {MatButton, MatIconButton} from '@angular/material/button';
import {Router, RouterLink} from '@angular/router';
import {CursoService} from '../../services/curso-service';
import {Curso} from '../../model/curso';
import { MatIcon } from '@angular/material/icon';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-curso-listar-component',
  imports: [
    MatTable,
    MatIcon,
    MatIconButton,
    MatColumnDef,
    MatHeaderCell,
    MatHeaderRow,
    MatRow,
    MatHeaderRowDef,
    MatRowDef,
    MatPaginator,
    MatSort,
    MatSortHeader,
    MatButton,
    RouterLink,
    MatCellDef,
    MatHeaderCellDef,
    MatCell,
    DatePipe,
  ],
  templateUrl: './curso-listar-component.html',
  styleUrl: './curso-listar-component.css'
})
export class CursoListarComponent implements OnInit, AfterViewInit {
  lista : Curso[] = [];
  displayedColumns = ['id', 'nombreCurso', 'descripcion', 'dificultad','fechaRegistrada','accion01','accion02'];
  dataSource: MatTableDataSource<Curso> = new MatTableDataSource<Curso>();


  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;


  cursoService: CursoService = inject(CursoService);
  route: Router = inject(Router);

  ngOnInit() {
    console.log("Cargando ngOnInit.....");
    this.cursoService.getListaCambio().subscribe({
      next:(data: Curso[]) => {
        this.dataSource.data = data;
      },
      error: (err) => console.error('Error al suscribirse a listaCambio:', err)
    });

    this.cursoService.actualizarLista();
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
    this.cursoService.list().subscribe({
      next: (data: Curso[]) => {
        this.dataSource.data = data;
      },
      error: (error) => console.log('Error al cargar la lista:', error),
    });
  }

  deleteCurso(id: number): void {
    if (confirm('¿Estás seguro de que quieres eliminar este curso? Esta acción no se puede deshacer!!')) {
      this.cursoService.delete(id).subscribe({
        next: () => {
          console.log('Curso eliminado exitosamente:', id);
          this.dataSource.data = this.dataSource.data.filter(p => p.id !== id);
        },
        error: (error) => {
          console.error('Error al eliminar curso:', error);
        }
      });
    }
  }

}
