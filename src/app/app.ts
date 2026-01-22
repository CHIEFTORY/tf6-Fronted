
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import {NavVarComponent} from './componente/nav-var-component/nav-var-component';


@Component({
  selector: 'app-root',

  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    NavVarComponent,
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})

export class App {



  getCurrentYear(): number {
    return new Date().getFullYear();
  }

  rol: any;
  esAdministrador(): boolean {
    let es : boolean = false;
    this.rol = localStorage.getItem('rol');
    if( this.rol == 'ROLE_ADMIN' ) {
      es = true;
    }
    return es;
  }


  esUser(): boolean {
    let es: boolean = false;
    this.rol = localStorage.getItem('rol');
    // Corrige la condición para verificar ambos roles
    if (this.rol === 'ROLE_USER' || this.rol === 'ROLE_ADMIN') {
      es = true;
    }
    return es;
  }


}
