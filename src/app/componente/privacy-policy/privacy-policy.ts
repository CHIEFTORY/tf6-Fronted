// src/app/privacy-policy/privacy-policy.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Necesario si usas *ngIf, *ngFor, etc.

@Component({
  selector: 'app-privacy-policy',
  standalone: true, // ¡CRÍTICO: debe ser standalone!
  imports: [CommonModule], // Si usas directivas comunes en tu HTML
  templateUrl: './privacy-policy.html',
  styleUrls: ['./privacy-policy.css']
})
export class PrivacyPolicy {
  // Aquí puedes añadir cualquier lógica si la necesitas en el futuro,
  // como manejar secciones expandibles o cargar contenido dinámico.
  // Por ahora, solo es una clase simple.
}
