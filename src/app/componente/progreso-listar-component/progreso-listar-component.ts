// src/app/components/progreso-listar/progreso-listar-component.ts

import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';

import { ProgresoService } from '../../services/progreso-service';
import { Progreso } from '../../model/progreso';
import {AsesorService} from '../../services/asesor-service';
import {Asesor} from '../../model/asesor';
// Importa Curso y User si los necesitas directamente en el componente para tipado



@Component({
  selector: 'app-progreso-listar-component',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatGridListModule,
    DatePipe,
    MatFormFieldModule,
    MatInputModule,
    FormsModule
  ],
  templateUrl: './progreso-listar-component.html',
  styleUrl: './progreso-listar-component.css'
})
export class ProgresoListarComponent implements OnInit {

  progresoService: ProgresoService = inject(ProgresoService);
  cursosMatriculados: Progreso[] = [];
  usernameFilter: string = '';
  busquedaRealizada: boolean = false;
  asesorService: AsesorService = inject(AsesorService);
  listaAsesores: Asesor[] = [];




  ngOnInit(): void {
    this.asesorService.list().subscribe({
      next: (data: Asesor[]) => {
        this.listaAsesores = data;
        console.log('Lista de asesores cargada:', this.listaAsesores);
      },
      error: (err) => {
        console.error('Error al cargar asesores:', err);
      }
    });


    const loggedInUsername = localStorage.getItem('username');
    if (loggedInUsername) {
      this.usernameFilter = loggedInUsername; // Opcional: precargar el input del filtro con el username
      this.filterProgress(); // Llamar al método de filtrado con el username del usuario logeado
    } else {
      console.warn('No se encontró el nombre de usuario en localStorage. Asegúrate de que el login lo guarda.');
      // Puedes añadir un mensaje al usuario o redirigir al login si no hay username
    }
  }

  // loadAllProgress() ya no se llamará al inicio, solo si la usas en otro contexto
  loadAllProgress(): void {
    this.progresoService.list().subscribe({
      next: (data: Progreso[]) => {
        this.cursosMatriculados = data;
        console.log('Todos los cursos matriculados cargados (vía loadAllProgress, no por defecto):', this.cursosMatriculados);
      },
      error: (error) => {
        console.error('Error al cargar todos los cursos matriculados:', error);
      }
    });
  }




  filterProgress(): void {
    this.busquedaRealizada = true;

    if (this.usernameFilter.trim()) {
      this.progresoService.filterProgressByUsername(this.usernameFilter.trim()).subscribe({
        next: (data: Progreso[]) => {
          this.cursosMatriculados = data;
          console.log('Cursos Matriculados filtrados:', this.cursosMatriculados);
          if (data.length === 0) {
            console.log('No se encontraron progresos para el usuario:', this.usernameFilter);
          }
        },
        error: (error) => {
          console.error('Error al filtrar cursos por usuario:', error);
          alert('Error al buscar progresos por usuario. Asegúrate que el usuario exista o que el backend esté funcionando.');
          this.cursosMatriculados = [];
        }
      });
    } else {
      // Si el filtro está vacío, limpiar la lista de cursos mostrados
      this.cursosMatriculados = [];
      console.log('Filtro vacío. No se muestran cursos.');
      // Puedes añadir un alert o mensaje al usuario si intentó buscar con el campo vacío
      // alert('Por favor, ingresa un nombre de usuario para filtrar.');
    }
  }


  clearFilter(): void {
    this.usernameFilter = ''; // Limpiar el campo de entrada
    this.cursosMatriculados = []; // ¡Importante: limpiar la lista para que no se muestre nada!
    this.busquedaRealizada = false; // Resetear el estado de búsqueda
    console.log('Filtro limpiado. La lista de cursos está vacía.');
  }

  onMarcarComoCompletado(progreso: Progreso): void {
    if (progreso.estado === 'COMPLETADO') {
      alert('Este curso ya está marcado como completado.');
      return;
    }

    if (confirm(`¿Estás seguro de que quieres marcar "${progreso.curso?.nombreCurso}" como completado?`)) {
      this.progresoService.markCourseAsCompleted(progreso.id).subscribe({
        next: (response) => {
          console.log('Progreso actualizado:', response);
          alert('¡Curso marcado como completado exitosamente! Tu ranking ha sido actualizado.');
          // Actualizar el estado en la lista local para reflejar el cambio en la UI
          const index = this.cursosMatriculados.findIndex(p => p.id === progreso.id);
          if (index !== -1) {
            this.cursosMatriculados[index].estado = 'COMPLETADO';
            // También puedes actualizar `completado: true` si lo usas en la UI
            this.cursosMatriculados[index].completado = true;
          }
        },
        error: (error) => {
          console.error('Error al marcar curso como completado:', error);
          if (error.status === 403) {
            alert('No tienes permiso para marcar este curso como completado o no eres el propietario.');
          } else if (error.status === 404) {
            alert('El progreso del curso no fue encontrado.');
          } else {
            alert('Hubo un error al marcar el curso como completado. Por favor, inténtalo de nuevo.');
          }
        }
      });
    }
  }


}
