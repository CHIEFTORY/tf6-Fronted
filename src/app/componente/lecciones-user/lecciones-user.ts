// src/app/components/lecciones-user/lecciones-user.ts
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import { LeccionService } from '../../services/leccion-service';
import { Leccion } from '../../model/leccion';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import {Subject, takeUntil} from 'rxjs';
import {MatSnackBar} from '@angular/material/snack-bar';
import {DomSanitizer, SafeResourceUrl} from '@angular/platform-browser';
import {LoginService} from '../../services/login-service'; // Para los íconos

@Component({
  selector: 'app-lecciones-user',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    RouterLink
  ],
  templateUrl: './lecciones-user.html',
  styleUrl: './lecciones-user.css'
})
export class LeccionesUser implements OnInit {
  private readonly destroy$ = new Subject<void>();

  cursoId: number;
  // **IMPORTANTE:** Este userId debe obtenerse del servicio de autenticación del usuario logueado.
  // Por ahora, es un valor fijo para que funcione el ejemplo.
  // Deberías inyectar tu AuthService y obtener el ID del usuario actual.
  userId: number = 1; // <--- ¡REEMPLAZAR CON EL ID DEL USUARIO AUTENTICADO!

  lecciones: Leccion[] = [];
  leccionService: LeccionService = inject(LeccionService); // Inyecta el servicio
  private snackBar = inject(MatSnackBar);
  private router = inject(Router);
  private sanitizer = inject(DomSanitizer);
  private loginService = inject(LoginService); // Inyecta tu LoginService
  constructor(private route: ActivatedRoute) { }

  getSafeVideoUrl(videoUrl: string): SafeResourceUrl {
    const videoId = this.extractVideoId(videoUrl);
    // CORRECTED: Changed the YouTube embed URL format
    const embedUrl = `https://www.youtube.com/embed/${videoId}`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl);
  }

  private extractVideoId(url: string): string {
    const regExp = /^.*(?:youtu\.be\/|v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[1].length === 11 ? match[1] : '';
  }

  ngOnInit(): void {
    this.route.paramMap.pipe(
      takeUntil(this.destroy$)
    ).subscribe({
      next: (params) => {
        const idParam = params.get('id');

        if (!idParam) {
          this.mostrarError('No se proporcionó un ID de curso en la URL');
          this.router.navigate(['/cursos']);
          return;
        }

        const id = parseInt(idParam, 10);
        if (isNaN(id) || id <= 0) {
          this.mostrarError('El ID del curso proporcionado no es válido');
          this.router.navigate(['/cursos']);
          return;
        }

        this.cursoId = id;
        this.loadLeccionesForCourseAndUser();
      },
      error: (error) => {
        console.error('Error al procesar los parámetros de la ruta:', error);
        this.mostrarError('Error al cargar el curso');
        this.router.navigate(['/cursos']);
      }
    });
  }

  private mostrarError(mensaje: string): void {
    this.snackBar.open(mensaje, 'Cerrar', {
      duration: 5000,
      horizontalPosition: 'center',
      verticalPosition: 'bottom'
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadLeccionesForCourseAndUser(): void {
    if (this.cursoId !== undefined) { // Ya no necesitas verificar this.userId aquí
      this.leccionService.getLeccionesByCursoIdForAuthenticatedUser(this.cursoId) // Llama al nuevo método
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (data: Leccion[]) => {
            this.lecciones = data;
          },
          error: (error) => {
            console.error('Error al cargar las lecciones:', error);
            this.mostrarError('Error al cargar las lecciones del curso');
          }
        });
    } else {
      this.mostrarError('No se pudo cargar las lecciones: Falta ID de curso.');
      this.router.navigate(['/MisCursos']);
    }
  }



}
