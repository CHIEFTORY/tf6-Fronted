import { Component } from '@angular/core';
import {RouterLink} from '@angular/router';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],

  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {
  equipo = [
    {
      nombre: 'Mauricio Parra',
      rol: 'Desarrollador Principal',
      descripcion: 'Encargado de la arquitectura y el desarrollo backend del proyecto.',
      imagen: 'assets/mauri.jpg'
    },
    {
      nombre: 'Diego Apastegui',
      rol: 'Diseñador UI/UX',
      descripcion: 'Creador de la interfaz de usuario intuitiva y atractiva de CONECTADOS+.',
      imagen: 'assets/dieguitoo.jpg'
    },
    {
      nombre: "Martin Salcedo",
      rol: "Analista de Datos",
      descripcion: "Responsable de la recopilación, análisis e interpretación de grandes conjuntos de datos para identificar tendencias y patrones.",
      imagen: "assets/martin.jpg"
    },
    {
      nombre: "Nelson Ortiz",
      rol: "Especialista en QA",
      descripcion: "Garantiza la calidad del software a través de pruebas exhaustivas y la identificación de defectos antes del lanzamiento.",
      imagen: "assets/nelson.jpg"
    },
    {
      nombre: "Luis Callirdos",
      rol: "Content Manager",
      descripcion: "Encargado de la creación, edición y optimización de contenido digital para la plataforma.",
      imagen: "assets/luis.jpg"
    },
  ];

  mision = 'Nuestra misión es mejorar la vida de los adultos mayores facilitandoles el acceso a las tecnologías actuales e imprescindibles. Nos comprometemos a proporcionar una guía virtual didáctica e interactiva, diseñada específicamente para familiarizar a este segmento de la población con las aplicaciones móviles y herramientas digitales contemporáneas. Buscamos eliminar la brecha digital al facilitar el aprendizaje y la adopción de la tecnología, mejorando así la calidad de vida de nuestros usuarios y promoviendo su integración activa en la sociedad.';
  vision = 'En una realidad cada vez más dependiente de la tecnológica, nuestra visión es ser líderes en el acceso tecnológico para adultos mayores en todo el Perú. Buscamos cambiar positivamente su relación con la tecnología, capacitándolos mediante aplicaciones móviles y facilitando su familiarización con las herramientas digitales más importantes en la actualidad.';
  valores = ['Innovación', 'Calidad', 'Accesibilidad', 'Colaboración', 'Integridad'];

}
