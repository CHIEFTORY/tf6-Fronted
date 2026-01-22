// src/app/components/progreso-nuevo/progreso-nuevo.ts

import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { ActivatedRoute, Router } from '@angular/router';
import { ProgresoService } from '../../services/progreso-service';
import { Progreso } from '../../model/progreso';
import { CursoService } from '../../services/curso-service';
import { Curso } from '../../model/curso';

import { MatCard, MatCardContent, MatCardTitle } from '@angular/material/card';
import { MatFormField, MatHint, MatInput, MatInputModule, MatLabel } from '@angular/material/input';
import { MatSelect } from '@angular/material/select';
import { MatNativeDateModule, MatOption } from '@angular/material/core';
import { MatButton } from '@angular/material/button';
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerModule,
  MatDatepickerToggle
} from '@angular/material/datepicker';

import { User } from '../../model/user';
import { UsuarioService } from '../../services/usuario-service';
import { ConfirmClickDirective } from '../../directive/confirm-click.directive';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-progreso-nuevo',
  standalone: true,
  imports: [
    MatCard,
    ConfirmClickDirective,
    MatCardTitle,
    MatCardContent,
    ReactiveFormsModule,
    MatFormField,
    MatLabel,
    MatInput,
    MatHint,
    MatDatepickerToggle,
    MatDatepicker,
    MatInputModule,
    MatNativeDateModule,
    MatDatepickerModule,
    MatOption,
    MatSelect,
    MatDatepickerInput,
    MatButton
  ],
  templateUrl: './progreso-nuevo.html',
  styleUrl: './progreso-nuevo.css'
})
export class ProgresoNuevo {

  progresoForm: FormGroup;

  fb = inject(FormBuilder);
  progresoService: ProgresoService = inject(ProgresoService);
  usuarioService: UsuarioService = inject(UsuarioService);
  cursoService: CursoService = inject(CursoService);

  route: ActivatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  snackBar: MatSnackBar = inject(MatSnackBar);

  lista: Curso[] = [];
  curso: Curso = new Curso();

  public idCursoSelecionado: number = 0;
  id: number = 0;
  edition: boolean = false;

  loggedInUserUsername: string | null = null;
  loggedInUserId: number | null = null;

  constructor() {
    this.progresoForm = this.fb.group({
      id: [''],
      estado: ['', Validators.required],
      fechaInscripcion: ['', Validators.required],
      curso: ['', Validators.required],
      user: [''],
      userUsername: [''],
    });
  }

  ngOnInit() {
    this.loadLista();

    this.route.params.subscribe(data => {
      this.id = data['id'];
      this.edition = data['id'] != null;
      if (this.edition) {
        this.cargaForm();
      }
    });

    this.loggedInUserUsername = localStorage.getItem('username');
    const userIdString = localStorage.getItem('userId');

    if (userIdString) {
      this.loggedInUserId = parseInt(userIdString, 10);
    }

    this.progresoForm.patchValue({
      userUsername: this.loggedInUserUsername,
    });

    this.progresoForm.get('userUsername')?.disable();

    // Fecha automática si NO estamos en edición
    if (!this.edition) {
      const fechaActual = new Date();
      this.progresoForm.patchValue({ fechaInscripcion: fechaActual });
      this.progresoForm.get('fechaInscripcion')?.disable();
    }
  }

  loadLista() {
    this.cursoService.list().subscribe({
      next: data => {
        this.lista = data;
      },
      error: error => {
        console.log(error);
        this.snackBar.open('❌ Error al cargar cursos', 'Cerrar', {
          duration: 2500,
          verticalPosition: 'top',
          horizontalPosition: 'center',
          panelClass: ['snackbar-error']
        });
      }
    });
  }

  cargaForm() {
    this.progresoService.listId(this.id).subscribe({
      next: (data: Progreso) => {
        console.log("Datos de la matricula a editar:", data);

        this.progresoForm.patchValue({
          estado: data.estado,
          fechaInscripcion: data.fechaInscripcion,
          curso: data.curso?.id,
          userUsername: data.user?.username
        });

        if (data.user?.id) {
          this.loggedInUserId = data.user.id;
        }
      },
      error: (err) => {
        console.error("Error al cargar matricula para editar:", err);
        this.snackBar.open('❌ Error al cargar matrícula', 'Cerrar', {
          duration: 2500,
          verticalPosition: 'top',
          horizontalPosition: 'center',
          panelClass: ['snackbar-error']
        });
      }
    });
  }

  // ✅ IMPORTANTE:
  // Este método se ejecuta SOLO después del (confirmed) del directive
  // NO debe tener ConfirmDialog ni confirm() aquí.
  onSubmit() {
    const formValue = this.progresoForm.getRawValue();

    // Validación
    if (!this.edition && !this.progresoForm.valid) {
      this.progresoForm.markAllAsTouched();
      this.snackBar.open('⚠️ Completa todos los campos requeridos', 'Cerrar', {
        duration: 2500,
        verticalPosition: 'top',
        horizontalPosition: 'center',
        panelClass: ['snackbar-warning']
      });
      return;
    }

    if (this.loggedInUserId === null) {
      this.snackBar.open('❌ No se encontró el usuario logeado (userId)', 'Cerrar', {
        duration: 2500,
        verticalPosition: 'top',
        horizontalPosition: 'center',
        panelClass: ['snackbar-error']
      });
      return;
    }

    // Mapear Progreso
    const progreso = new Progreso();
    progreso.id = formValue.id;
    progreso.estado = formValue.estado;
    progreso.fechaInscripcion = formValue.fechaInscripcion;

    progreso.curso = new Curso();
    progreso.curso.id = formValue.curso;

    progreso.user = new User();
    progreso.user.id = this.loggedInUserId;

    if (!this.edition) {
      // Insertar
      this.progresoService.insert(progreso).subscribe({
        next: (data: Progreso) => {
          this.progresoService.actualizarLista();
          console.log("Progreso agregado:", data);

          this.snackBar.open('✅ Curso matriculado exitosamente', 'Cerrar', {
            duration: 2200,
            verticalPosition: 'top',
            horizontalPosition: 'center',
            panelClass: ['snackbar-success']
          });

          this.router.navigate(['/MisCursos']);
        },
        error: (err) => {
          console.error("Error al matricular:", err);

          this.snackBar.open('⚠️ Ya estás matriculado en este curso', 'Cerrar', {
            duration: 2500,
            verticalPosition: 'top',
            horizontalPosition: 'center',
            panelClass: ['snackbar-warning']
          });
        }
      });

    } else {
      // Actualizar
      this.progresoService.update(progreso).subscribe({
        next: (data: Progreso) => {
          this.progresoService.actualizarLista();
          console.log("Progreso actualizado:", data);

          this.snackBar.open('✅ Progreso actualizado', 'Cerrar', {
            duration: 2200,
            verticalPosition: 'top',
            horizontalPosition: 'center',
            panelClass: ['snackbar-success']
          });

          this.router.navigate(['/progreso']);
        },
        error: (err) => {
          console.error("Error update:", err);

          this.snackBar.open('❌ Error al actualizar progreso', 'Cerrar', {
            duration: 2500,
            verticalPosition: 'top',
            horizontalPosition: 'center',
            panelClass: ['snackbar-error']
          });
        }
      });
    }
  }
}
