// src/app/home/home.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface NewsEvent {
  title: string;
  description: string;
  date: string;
  imageUrl: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  title = 'Bienvenido a CONECTADOS+';
  subtitle = 'Tu futuro digital empieza aquí.';
  description = 'Ofrecemos cursos online de alta calidad para que adquieras las habilidades más demandadas en el mercado laboral. ¡Explora nuestras opciones y empieza a aprender hoy mismo!';

  newsEvents: NewsEvent[] = [
    {
      title: 'CONECTADOS+: Nuestra Visión para la Educación Digital en Perú',
      description: 'En Conectados+, hemos identificado una necesidad crucial: cerrar la brecha digital para nuestros adultos mayores.',
      date: '01 de Junio, 2025', // Ajustado a la fecha actual para simular una noticia reciente
      imageUrl: 'assets/abuela.jpg' // Imagen: Visión, futuro, educación digital
    },
    {
      title: 'Desarrollo Centrado en el Usuario: La Esencia de CONECTADOS+',
      description: 'Descubre cómo nuestro enfoque basado en el Lean UX Canvas y la investigación de necesidades nos permite construir una solución que realmente resuene con nuestros usuarios, como se detalla en nuestro Research.',
      date: '20 de Mayo, 2025',
      imageUrl: 'assets/user1.jpg' // Imagen: Investigación de usuarios, diseño UX
    },
    {
      title: 'Avances en la Arquitectura Web de CONECTADOS+',
      description: 'El equipo ha logrado hitos importantes en la definición de la Solution Profile y la implementación de la estructura, reflejados en nuestros prototipos de Figma y el repositorio de GitHub.',
      date: '15 de Mayo, 2025',
      imageUrl: 'assets/arqui2.jpeg' // Imagen: Código, arquitectura, desarrollo web
    },
    {
      title: 'CONECTADOS+: Compromiso con la Inclusión Digital y el Impacto Social',
      description: 'Nuestro proyecto se alinea con la meta de acortar la brecha digital en Perú, ofreciendo educación accesible y de calidad, un pilar fundamental de nuestra hipótesis inicial.',
      date: '05 de Mayo, 2025',
      imageUrl: 'assets/img3.jpg' // Imagen: Inclusión, comunidad, impacto social
    }
  ];
}



  //message: string = 'Esperando llamada a la API...';

  /*useApi() {
    fetch('http://18.221.156.97:8080/test')
      .then(response => response.text()) // Obtiene el texto de la respuesta
      .then(text => this.message = text) // Asignar el texto obtenido a la variable message
      .catch(error => {
        // Captura cualquier error en la llamada a la API
        console.error('Error fetching data:', error);
        this.message = 'Error fetching data';
      });
  }*/

