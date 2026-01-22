import { Component, inject, OnInit } from '@angular/core';
import { MatCard, MatCardContent, MatCardTitle } from '@angular/material/card';
import {MatFormField, MatHint, MatInput, MatLabel} from '@angular/material/input';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { CursoService } from '../../services/curso-service';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import { Curso } from '../../model/curso';

// Módulos de Angular Material que sí se usan
import { MatInputModule } from '@angular/material/input';
import {LeccionService} from '../../services/leccion-service';
import {Leccion} from '../../model/leccion';
import {MatNativeDateModule, MatOption} from '@angular/material/core';
import {MatSelect, MatSelectModule} from '@angular/material/select';
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerModule,
  MatDatepickerToggle
} from '@angular/material/datepicker';
import {MatIcon} from '@angular/material/icon';


@Component({
  selector: 'app-curso-nuevo-edit-component',
  standalone: true, // Se mantiene standalone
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
    MatIcon,
    RouterLink,
    //add
    // Add MatSelect here

  ],
  templateUrl: './curso-nuevo-edit-component.html',
  styleUrl: './curso-nuevo-edit-component.css'
})
export class CursoNuevoEditComponent implements OnInit {
  cursoForm: FormGroup;
  fb = inject(FormBuilder);
  cursoService: CursoService = inject(CursoService);

  route: ActivatedRoute = inject(ActivatedRoute);
  router = inject(Router);
  lista: Leccion[] = [];


  id: number = 0;
  edition: boolean = false;



  constructor() {
    this.cursoForm = this.fb.group({
      id : [''],
      nombreCurso: ['', Validators.required],
      descripcion: ['', Validators.required],
      dificultad: ['', Validators.required],
      fechaRegistrada: ['', Validators.required],

    });
  }



  ngOnInit() {
    this.route.params.subscribe(data => {
      // Capturamos el 'id' de la URL
      this.id = data['id'];
      this.edition = data['id'] != null;
      if (this.edition) {
        this.cargaForm();
      }
    });
  }

  cargaForm() {
    // El 'if' ya está en ngOnInit, no es necesario repetirlo
    this.cursoService.listId(this.id).subscribe({
      next: (data: Curso) => {
        console.log("Datos del curso a editar:", data);
        // Usamos patchValue para llenar el formulario con los datos del curso
        this.cursoForm.patchValue({
          nombreCurso: data.nombreCurso,
          descripcion: data.descripcion,
          dificultad: data.dificultad,
          fechaRegistrada: data.fechaRegistrada,

        });
      },
      error: (err) => {
        console.error("Error al cargar el curso para editar:", err);
        // Opcional: Redirigir si el curso no se encuentra
        // this.router.navigate(['/curso']);
      }
    });
  }

  onSubmit() {
    console.log("Enviando...sin validar")
    if(this.cursoForm.valid){
      const curso:Curso = new Curso();
      //leemos los datos de fomrulario
      curso.id = this.id;
      curso.nombreCurso = this.cursoForm.value.nombreCurso;
      curso.descripcion = this.cursoForm.value.descripcion;
      curso.dificultad = this.cursoForm.value.dificultad;
      curso.fechaRegistrada=this.cursoForm.value.fechaRegistrada

      if(!this.edition){
        this.cursoService.insert(curso).subscribe((data:Curso)=>{
          this.cursoService.actualizarLista();
          console.log("Datos actualizados:", data);
        })
      }else{
        this.cursoService.update(curso).subscribe((data:Curso)=>{
          this.cursoService.actualizarLista();
          console.log("Datos actualizados:", data);
        })
      }
      this.router.navigate(['/curso']);
    }
    else {
      console.log("Formulario no valido")
    }
  }




}
