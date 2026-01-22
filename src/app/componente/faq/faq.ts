// src/app/faq/faq.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormsModule} from '@angular/forms';

// Paso 1.1: Definir una interfaz para el tipo de objeto FAQ
interface FaqItem {
  question: string;
  answer: string;
  showAnswer: boolean; // <-- ¡Aquí le decimos a TypeScript que esta propiedad existe!
}

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './faq.html',
  styleUrls: ['./faq.css']
})
export class FAQ {
  // Paso 1.2: Usar la interfaz para tipar el array 'faqs'
  faqs: FaqItem[] = [ // <-- Aquí tipamos el array
    {
      question: '¿Qué es CONECTADOS+?',
      answer: 'Conectados+ es una guía virtual didáctica e interactiva diseñada para ayudar a los adultos mayores a familiarizarse con el uso de aplicaciones móviles y herramientas digitales de uso común. Nuestro objetivo es reducir la brecha digital y mejorar su calidad de vida.',
      showAnswer: false
    },
    {
      question: '¿Cómo me registro en CONECTADOS+?',
      answer: 'Es muy sencillo. Haz clic en el botón "Regístrate Gratis" en la página de inicio o navega a la sección de "Registro" y completa el formulario con tus datos. ¡Te tomará solo unos minutos!',
      showAnswer: false
    },
    {
      question: '¿Los cursos tienen costo?',
      answer: 'Ofrecemos una variedad de cursos, algunos son gratuitos para que puedas probar nuestra plataforma y metodologías, y otros son de pago, brindando acceso a contenido más profundo y certificaciones reconocidas.',
      showAnswer: false
    },
    {
      question: ' ¿Qué tipo de aplicaciones y herramientas se enseñan en Conectados+?',
      answer: 'Nuestra guía de Conectados+ abarca una variedad de aplicaciones y herramientas digitales de uso común, pensadas para facilitar tu día a día. Aprenderás a usar aplicaciones de comunicación como WhatsApp y a realizar videollamadas para mantenerte conectado. También te familiarizarás con las herramientas bancarias para hacer pagos en línea y consultar tus saldos de forma segura.\n' +

        'Exploraremos el mundo de las redes sociales como Facebook, para que puedas conectar con tus familiares y amigos. Te enseñaremos a utilizar aplicaciones de transporte para pedir un taxi o un servicio de movilidad fácilmente. Además, cubriremos trámites digitales básicos que te permitirán acceder a servicios públicos en línea. Por último, pero no menos importante, recibirás consejos esenciales de seguridad digital para identificar posibles estafas y proteger tu información personal.',
      showAnswer: false
    },
    {
      question: '¿Puedo acceder a los cursos desde cualquier dispositivo?',
      answer: 'Absolutamente. Nuestra plataforma está diseñada para ser 100% responsiva, lo que significa que puedes aprender desde tu computadora, tablet o teléfono móvil, en cualquier momento y lugar.',
      showAnswer: false
    },
    {
      question: '¿Qué hago si tengo problemas técnicos o dudas sobre un curso?',
      answer: 'Contamos con un equipo de soporte técnico y tutores dedicados. Puedes contactarnos a través de la sección de "Contacto" o el foro de cada curso. ¡Estamos aquí para ayudarte en tu camino de aprendizaje!',
      showAnswer: false
    }
  ];

  // Paso 1.3: Tipar el parámetro 'faq' en toggleAnswer
  toggleAnswer(faq: FaqItem) { // <-- Aquí tipamos el parámetro
    faq.showAnswer = !faq.showAnswer;
  }

}
