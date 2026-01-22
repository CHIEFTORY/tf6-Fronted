// src/app/components/progreso-nuevo/progreso-nuevo.ts

import {Component, inject} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';

import {ActivatedRoute, Router} from '@angular/router';
import {ProgresoService} from '../../services/progreso-service';
import {Progreso} from '../../model/progreso';
import {CursoService} from '../../services/curso-service';
import {Curso} from '../../model/curso';

import {MatCard, MatCardContent, MatCardTitle} from '@angular/material/card';
import {MatFormField, MatHint, MatInput, MatInputModule, MatLabel, MatSuffix} from '@angular/material/input';
import {MatSelect} from '@angular/material/select';
import {MatNativeDateModule, MatOption} from '@angular/material/core';
import {MatButton} from '@angular/material/button';
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerModule,
  MatDatepickerToggle
} from '@angular/material/datepicker';
import {User} from '../../model/user';
import {UsuarioService} from '../../services/usuario-service';
import {MatDialog} from '@angular/material/dialog';
import {ConfirmDialog} from '../confirm-dialog/confirm-dialog';


@Component({
  selector: 'app-progreso-nuevo',
  imports: [

    MatCard,
    MatCardTitle,
    MatCardContent,
    ReactiveFormsModule,
    MatFormField,
    MatFormField,
    MatLabel,
    MatInput,
    MatHint,
    MatDatepickerToggle,
    MatDatepicker,
    MatFormField,
    MatInputModule,//add
    MatNativeDateModule,//add
    MatDatepickerModule,
    MatOption,
    MatSelect,
    MatDatepickerInput,
    MatButton,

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
  lista: Curso[] = [];
  curso: Curso = new Curso();

  route: ActivatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  public idCursoSelecionado: number = 0;
  id: number = 0;
  edition: boolean = false;
  disabled="true"
  dialog = inject(MatDialog);


  loggedInUserUsername: string | null = null;
  loggedInUserId: number | null = null; // Puede ser null si no se encuentra en localStorage

  constructor() {
    this.progresoForm = this.fb.group({
      id : [''],
      estado: ['', Validators.required],
      fechaInscripcion : ['', Validators.required],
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

    // Deshabilitar solo el campo de visualización
    this.progresoForm.get('userUsername')?.disable();

    // 👇 Establecer la fecha actual automáticamente SOLO si NO estamos en edición
    if (!this.edition) {
      const fechaActual = new Date();
      this.progresoForm.patchValue({ fechaInscripcion: fechaActual });
      this.progresoForm.get('fechaInscripcion')?.disable(); // Si quieres que no sea editable
    }
  }

  loadLista() {
    this.cursoService.list().subscribe({
      next: data => {
        this.lista = data;
      },
      error: error => {
        console.log(error);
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
          // Al cargar para edición, si data.user?.id es number, está bien.
          // Si es null/undefined, debes decidir si el campo userUsername debe mostrar "N/A"
          // o si este caso es imposible.
          userUsername: data.user?.username
        });
        // Si el user cargado para edición tiene un ID, y no es el loggedInUserId,
        // esto implicaría que se está editando la matrícula de otro usuario.
        // Asegúrate de que la lógica de tu aplicación permite esto o lo restringe.
        // Para este caso, mantenemos la lógica de que el usuario logeado es el único relevante para la edición.
        if (data.user?.id) {
          this.loggedInUserId = data.user.id;
        }
      },
      error: (err) => {
        console.error("Error al cargar la leccion para editar:", err);
      }
    });
  }

  onSubmit() {
    const formValue = this.progresoForm.getRawValue();

    if (!this.edition && !this.progresoForm.valid) {
      alert('Por favor, complete todos los campos requeridos para la matrícula.');
      this.progresoForm.markAllAsTouched();
      return;
    }

    if (this.loggedInUserId === null) {
      alert('Error: No se pudo obtener el ID del usuario logeado. Por favor, asegúrese de haber iniciado sesión correctamente.');
      return;
    }

    const progreso = new Progreso();
    progreso.id = formValue.id;
    progreso.estado = formValue.estado;
    progreso.fechaInscripcion = formValue.fechaInscripcion;

    progreso.curso = new Curso();
    progreso.curso.id = formValue.curso;

    progreso.user = new User();
    progreso.user.id = this.loggedInUserId;

    // 🧠 Mostramos el diálogo antes de ejecutar
    const mensajeConfirmacion = this.edition
      ? '¿Deseas actualizar el progreso de este curso?'
      : '¿Deseas confirmar la matrícula a este curso?';

    const dialogRef = this.dialog.open(ConfirmDialog, {
      data: { message: mensajeConfirmacion }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (!this.edition) {
          this.progresoService.insert(progreso).subscribe({
            next: (data: Progreso) => {
              this.progresoService.actualizarLista();
              console.log("Progreso agregado exitosamente:", data);
              alert('¡Curso matriculado exitosamente!');
              this.router.navigate(['/MisCursos']);
            },
            error: (err) => {
              console.error("Error al matricular el curso:", err);
              alert('Ya estás matriculado en este curso.');
            }
          });
        } else {
          this.progresoService.update(progreso).subscribe({
            next: (data: Progreso) => {
              this.progresoService.actualizarLista();
              console.log("Progreso actualizado exitosamente:", data);
              alert('¡Progreso actualizado exitosamente!');
              this.router.navigate(['/progreso']);
            },
            error: (err) => {
              console.error("Error al actualizar progreso:", err);
              alert('Error al actualizar progreso. Por favor, inténtelo de nuevo.');
            }
          });
        }
      } else {
        console.log('El usuario canceló la operación.');
      }
    });
  }
}
