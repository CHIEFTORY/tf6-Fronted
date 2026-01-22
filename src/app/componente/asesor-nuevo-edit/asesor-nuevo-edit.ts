import {Component, inject} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {LeccionService} from '../../services/leccion-service';
import {CursoService} from '../../services/curso-service';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {Curso} from '../../model/curso';
import {AsesorService} from '../../services/asesor-service';
import {Leccion} from '../../model/leccion';
import {Asesor} from '../../model/asesor';
import {MatButton} from '@angular/material/button';
import {MatCard, MatCardContent, MatCardTitle} from '@angular/material/card';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {MatSelect} from '@angular/material/select';
import {MatOption} from '@angular/material/core';
import {MatIcon} from '@angular/material/icon';

@Component({
  selector: 'app-asesor-nuevo-edit',
  imports: [
    FormsModule,
    MatButton,
    MatCard,
    MatCardContent,
    MatCardTitle,
    MatFormField,
    MatIcon,
    MatInput,
    MatLabel,
    MatOption,
    MatSelect,
    ReactiveFormsModule,
    RouterLink,
    MatFormField,

  ],
  templateUrl: './asesor-nuevo-edit.html',
  styleUrl: './asesor-nuevo-edit.css'
})
export class AsesorNuevoEdit {

  asesorForm: FormGroup;
  fb = inject(FormBuilder);
  asesorService: AsesorService = inject(AsesorService);
  cursoService : CursoService = inject(CursoService);
  route: ActivatedRoute = inject(ActivatedRoute);
  router:Router =inject(Router);
  public idCursoSeleccionado: number = 0;
  lista: Curso[] = [];
  curso: Curso = new Curso();
  id : number = 0;
  edition = false;

  constructor() {
    this.asesorForm = this.fb.group({
      id: [0], // Correction 1: Initialize ID as a number
      nombreCompleto: ['', Validators.required],
      correo: ['', Validators.required],
      telefono: ['', Validators.required],
      dni: ['', Validators.required],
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
    this.asesorService.listId(this.id).subscribe({
      next: (data: Asesor) => {
        console.log("Datos del Asesor a editar:", data);
        this.asesorForm.patchValue({
          // Include id in patchValue to ensure the form control is updated
          id: data.id,
          nombreCompleto: data.nombreCompleto,
          correo: data.correo,
          telefono: data.telefono,
          dni: data.dni,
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
    if(this.asesorForm.valid){
      const asesor = new Asesor();
      // Correction 3: Explicitly use this.id for updates
      if (this.edition) {
        asesor.id = this.id;
      } else {
        asesor.id = this.asesorForm.controls['id'].value;
      }
      asesor.nombreCompleto = this.asesorForm.value.nombreCompleto;
      asesor.correo = this.asesorForm.value.correo;
      asesor.telefono = this.asesorForm.value.telefono;
      asesor.dni = this.asesorForm.value.dni;

      asesor.curso = this.curso;
      asesor.curso.id = this.asesorForm.value.curso;
      console.log("Leccion leido del Form:", asesor);

      if(!this.edition){
        this.asesorService.insert(asesor).subscribe((data:Asesor)=>{
          this.asesorService.actualizarLista();
          console.log("Datos actualizados:", data);
        })
      }else{
        this.asesorService.update(asesor).subscribe((data:Asesor)=>{
          this.asesorService.actualizarLista();
          console.log("Datos actualizados:", data);
        }, error => { // Correction 4: Add error handling for update
          console.error("Error al actualizar leccion:", error);
          alert('Error al actualizar la lección. Por favor, revisa la consola para más detalles.');
        })
      }
      this.router.navigate(['/asesor']);

    }else{
      alert("Formulario no valido!");
      console.log("Formulario no valido!");
    }
  }

}
