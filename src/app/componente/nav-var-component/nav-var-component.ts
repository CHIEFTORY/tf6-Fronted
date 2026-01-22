import { Component } from '@angular/core';
import {MatToolbar, MatToolbarRow} from '@angular/material/toolbar';
import {MatButton, MatIconButton} from '@angular/material/button';
import {Router, RouterLink} from '@angular/router';
import {MatSidenav, MatSidenavContainer, MatSidenavModule} from '@angular/material/sidenav';
import {MatIcon} from '@angular/material/icon';
import {MatTooltip} from '@angular/material/tooltip';

@Component({
  selector: 'app-nav-var-component',
  imports: [
    MatToolbar,
    MatButton,
    RouterLink,
    MatToolbarRow,
    MatSidenavModule,
    MatSidenavContainer,
    MatIconButton,
    MatIcon,
    MatTooltip
  ],
  templateUrl: './nav-var-component.html',
  styleUrl: './nav-var-component.css'
})
export class NavVarComponent {
  isMenuOpen = false;

  constructor(private router: Router) {}

  logout(): void {
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  rol: any;

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }
  cerrarMenu() {
    if (window.innerWidth <= 768) {
      this.isMenuOpen = false;
    }
  }

  esAdministrador(): boolean {
    let es : boolean = false;
    this.rol = localStorage.getItem('rol');
    if( this.rol == 'ROLE_ADMIN' ) {
      es = true;
    }
    return es;
  }
  isDarkMode = false;

  ngOnInit() {
    this.isDarkMode = localStorage.getItem('theme') === 'dark';

    if (this.isDarkMode) {
      document.body.classList.add('dark-mode');
    }
  }

  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
    localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');

    document.body.classList.toggle('dark-mode', this.isDarkMode);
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
