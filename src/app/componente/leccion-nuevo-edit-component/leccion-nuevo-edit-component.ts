// src/app/components/leccion-nuevo-edit-component/leccion-nuevo-edit-component.ts
import {Component, inject} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {LeccionService} from '../../services/leccion-service';

import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {CursoService} from '../../services/curso-service';
import {Curso} from '../../model/curso';
import {Leccion} from '../../model/leccion';
import {MatCard, MatCardContent, MatCardTitle} from '@angular/material/card';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {MatSelect} from '@angular/material/select';
import {MatOption} from '@angular/material/core';
import {MatButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';

@Component({
  selector: 'app-leccion-nuevo-edit-component',
  imports: [
    MatCard,
    MatCardTitle,
    MatCardContent,
    ReactiveFormsModule,
    MatFormField,
    MatLabel,
    MatSelect,
    MatOption,
    MatInput,
    MatButton,
    MatIcon,
    RouterLink
  ],
  templateUrl: './leccion-nuevo-edit-component.html',
  styleUrl: './leccion-nuevo-edit-component.css'
})
export class LeccionNuevoEditComponent {
  leccionForm: FormGroup;
  fb = inject(FormBuilder);
  leccionService: LeccionService = inject(LeccionService);
  cursoService : CursoService = inject(CursoService);
  route: ActivatedRoute = inject(ActivatedRoute);
  router:Router =inject(Router);
  public idCursoSeleccionado: number = 0;
  lista: Curso[] = [];
  curso: Curso = new Curso();
  id : number = 0;
  edition = false;

  constructor() {
    this.leccionForm = this.fb.group({
      id: [0], // Correction 1: Initialize ID as a number
      titulo: ['', Validators.required],
      contenido: ['', Validators.required],
      videoUrl: ['', Validators.required],
      curso: ['', Validators.required],

    })
  }

  ngOnInit() {
    this.loadLista()
    this.route.params.subscribe(data => {
      // Capturamos el 'id' de la URL y aseguramos que sea un número
      this.id = Number(data['id']); // Correction 2: Convert ID to a number
      this.edition = data['id'] != null;
      if (this.edition) {
        this.cargaForm();
      }
    });
  }

  cargaForm() {
    this.leccionService.listId(this.id).subscribe({
      next: (data: Leccion) => {
        console.log("Datos del leccion a editar:", data);
        this.leccionForm.patchValue({
          // Include id in patchValue to ensure the form control is updated
          id: data.id,
          titulo: data.titulo,
          contenido: data.contenido,
          videoUrl: data.videoUrl,
          curso: data.curso ? data.curso.id : null,
        });
        this.idCursoSeleccionado = data.curso ? data.curso.id : 0;
      },
      error: (err) => {
        console.error("Error al cargar la leccion para editar:", err);
        // Opcional: Redirigir si el curso no se encuentra
        // this.router.navigate(['/curso']);
      }
    });
  }

  loadLista() {
    this.cursoService.list().subscribe({
      next: data => {
        this.lista = data;
      },
      error: error => {
        console.log(error);
      }
    })
  }

  onSubmit() {
    if(this.leccionForm.valid){
      const leccion = new Leccion();
      // Correction 3: Explicitly use this.id for updates
      if (this.edition) {
        leccion.id = this.id;
      } else {
        leccion.id = this.leccionForm.controls['id'].value;
      }
      leccion.titulo = this.leccionForm.value.titulo;
      leccion.contenido = this.leccionForm.value.contenido;
      leccion.videoUrl = this.leccionForm.value.videoUrl;

      leccion.curso = this.curso;
      leccion.curso.id = this.leccionForm.value.curso;
      console.log("Leccion leido del Form:", leccion);

      if(!this.edition){
        this.leccionService.insert(leccion).subscribe((data:Leccion)=>{
          this.leccionService.actualizarLista();
          console.log("Datos actualizados:", data);
        })
      }else{
        this.leccionService.update(leccion).subscribe((data:Leccion)=>{
          this.leccionService.actualizarLista();
          console.log("Datos actualizados:", data);
        }, error => { // Correction 4: Add error handling for update
          console.error("Error al actualizar leccion:", error);
          alert('Error al actualizar la lección. Por favor, revisa la consola para más detalles.');
        })
      }
      this.router.navigate(['/leccion']);

    }else{
      alert("Formulario no valido!");
      console.log("Formulario no valido!");
    }
  }
}
