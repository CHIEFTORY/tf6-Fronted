import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common'; // Import DatePipe
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips'; // Import MatChipsModule

import { CursoService } from '../../services/curso-service'; // Your CursoService
import { Curso } from '../../model/curso'; // Your Curso model

@Component({
  selector: 'app-cursos-demo',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatChipsModule, // Add MatChipsModule here
    DatePipe // Add DatePipe here
  ],
  templateUrl: './cursos-demo.html',
  styleUrl: './cursos-demo.css'
})
export class CursosDemo implements OnInit {

  private cursoService: CursoService = inject(CursoService);

  allCourses: Curso[] = [];
  filteredCourses: Curso[] = [];
  categories: string[] = [];
  selectedCategory: string | null = null;

  constructor() { }

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.cursoService.list().subscribe({
      next: (data: Curso[]) => {
        this.allCourses = data;
        this.filteredCourses = [...this.allCourses]; // Initially show all courses
        this.extractCategories();
        console.log('Cursos cargados:', this.allCourses);
      },
      error: (error) => {
        console.error('Error al cargar cursos:', error);
        // Handle error, e.g., show a user-friendly message
      }
    });
  }

  extractCategories(): void {
    // Extract unique difficulties as categories
    const uniqueDifficulties = new Set<string>();
    this.allCourses.forEach(curso => {
      if (curso.dificultad) {
        uniqueDifficulties.add(curso.dificultad);
      }
    });
    this.categories = ['Todos', ...Array.from(uniqueDifficulties)]; // Add 'Todos' option
  }

  filterCoursesByCategory(category: string): void {
    this.selectedCategory = category;
    if (category === 'Todos') {
      this.filteredCourses = [...this.allCourses];
    } else {
      this.filteredCourses = this.allCourses.filter(curso => curso.dificultad === category);
    }
  }
}
