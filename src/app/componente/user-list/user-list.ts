import {Component, inject, ViewChild} from '@angular/core';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef, MatRow, MatRowDef, MatTable,
  MatTableDataSource
} from '@angular/material/table';
import {User} from '../../model/user';
import {MatPaginator} from '@angular/material/paginator';
import {MatSort, MatSortHeader} from '@angular/material/sort';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {UsuarioService} from '../../services/usuario-service';
import {MatButton} from '@angular/material/button';
import {NgForOf, NgIf} from '@angular/common';
import {MatSnackBar} from '@angular/material/snack-bar';
import {MatDialog} from '@angular/material/dialog';



@Component({
  selector: 'app-user-list',
  standalone: true, // Asegúrate de que tu componente sea standalone si usas Angular 15+
  imports: [
    MatButton,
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
    RouterLink,
    MatHeaderCellDef,
    NgForOf,
    NgIf
  ],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})
export class UserList {
  lista : User[] = [];
  // Asegúrate de añadir 'accionChangeRole' aquí
  displayedColumns = ['id', 'username', 'password', 'roles',  'accion1'];
  dataSource: MatTableDataSource<User> = new MatTableDataSource<User>();
  private snackBar: MatSnackBar = inject(MatSnackBar);
  private dialog: MatDialog = inject(MatDialog); // Inyectar MatDialog

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;


  userService: UsuarioService = inject(UsuarioService);
  private activatedRoute: ActivatedRoute = inject(ActivatedRoute);
  route: Router = inject(Router);

  ngOnInit() {
    console.log("Cargando ngOnInit.....");
    this.userService.getListaCambio().subscribe({
      next:(data: User[]) => {
        this.dataSource.data = data;
      },
      error: (err) => console.error('Error al suscribirse a listaCambio:', err)
    });

    this.userService.actualizarLista();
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
    this.userService.list().subscribe({
      next: (data: User[]) => {

        this.dataSource.data = data;
      },
      error: (error) => console.log('Error al cargar la lista:', error),
    });
  }

  deleteUser(id: number): void {
    if (confirm('¿Estás seguro de que quieres eliminar a este usuario?')) {
      this.userService.deleteUser(id).subscribe({
        next: () => {
          this.snackBar.open('Usuario eliminado correctamente', 'Cerrar', { duration: 3000 });
          this.userService.actualizarLista(); // Actualiza la lista después de la eliminación
        },
        error: (err) => {
          console.error('Error al eliminar usuario:', err);
          if (err.status === 403) { // Si el backend devuelve FORBIDDEN
            this.snackBar.open('No puedes eliminar un usuario con rol de administrador.', 'Cerrar', { duration: 5000, panelClass: ['snackbar-error'] });
          } else if (err.status === 404) { // Si el backend devuelve NOT_FOUND
            this.snackBar.open('Usuario no encontrado.', 'Cerrar', { duration: 5000, panelClass: ['snackbar-error'] });
          } else {
            this.snackBar.open('Error al eliminar el usuario.', 'Cerrar', { duration: 5000, panelClass: ['snackbar-error'] });
          }
        }
      });
    }
  }





}
