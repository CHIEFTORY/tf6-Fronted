import {Component, inject} from '@angular/core';
import {MatCard, MatCardContent, MatCardTitle} from '@angular/material/card';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {MatButton} from '@angular/material/button';
import {Router, RouterLink} from '@angular/router';
import {LoginService} from '../../services/login-service';
import {RequestDto} from '../../model/request-dto';
import {ResponseDto} from '../../model/response-dto';
import {MatSnackBar} from '@angular/material/snack-bar';

@Component({
  selector: 'app-login-component',
  imports: [
    MatCard,
    MatCardTitle,
    MatCardContent,
    ReactiveFormsModule,
    MatFormField,
    MatLabel,
    MatInput,
    MatButton,
    RouterLink
  ],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css'
})
export class LoginComponent {
  userName: string;
  password: string;
  router: Router = inject(Router);
  loginForm: FormGroup;
  fb: FormBuilder = inject(FormBuilder);
  loginService: LoginService = inject(LoginService);

  snackBar: MatSnackBar = inject(MatSnackBar);
  constructor() {
    this.loginForm = this.fb.group({
      username: [null, [Validators.required]],
      password: [null, [Validators.required]],
    })
  }
  ngOnInit() {
    if(localStorage.getItem('token')!=null){
      localStorage.clear();//borra todos los items de localStorage
      //console.log("token y itmes eliminados...");
    }
    this.loadForm();
  }



  loadForm() {
    console.log("Loading...");
  }

  onSubmit() {
    if(this.loginForm.valid){
      const requestDto = new RequestDto();
      requestDto.username = this.loginForm.controls['username'].value;
      requestDto.password = this.loginForm.controls['password'].value;
      let responseDto = new ResponseDto();
      this.loginService.login(requestDto).subscribe({
        next: (data :ResponseDto) => {
          //console.log("Login Roles:", data.roles);
          //console.log("Login rol:", data.roles[0]);
          localStorage.setItem('token', data.jwt); //
          localStorage.setItem('rol', data.roles[0]); //

          if (data.userId) { // Verifica si userId existe en la respuesta
            localStorage.setItem('userId', data.userId.toString());
          } else {
            console.warn('El ID del usuario no está disponible en la respuesta del login.');
          }
          if (data.username) { // Verifica si username existe en la respuesta
            localStorage.setItem('username', data.username);
          } else {
            console.warn('El username no está disponible en la respuesta del login. Usando el del formulario.');
            localStorage.setItem('username', requestDto.username); // Fallback
          }
          // Si tu backend te devuelve el ID del usuario, sería mejor usarlo:
          // localStorage.setItem('userId', data.userId); // Descomenta si tu backend retorna userId
          //console.log('Rol guardado en localStorage:', localStorage.getItem('rol')); // <--- AÑADE ESTA LÍNEA

          this.snackBar.open('✅ Login correcto', 'Cerrar', {
            duration: 2200,
            verticalPosition: 'top',
            horizontalPosition: 'center',
            panelClass: ['snackbar-success']
          });

          this.router.navigate(['/home']); //
        },
        error: (error) => {
          console.log(error); //
          // ✅ mensaje bonito de error
          if (error.status === 403) {
            this.snackBar.open('🚫 No tienes permisos', 'Cerrar', {
              duration: 2500,
              verticalPosition: 'top',
              horizontalPosition: 'center',
              panelClass: ['snackbar-error']
            });
            return;
          }

          this.snackBar.open('❌ Usuario o contraseña incorrectos', 'Cerrar', {
            duration: 2500,
            verticalPosition: 'top',
            horizontalPosition: 'right'
          });
          this.router.navigate(['/login']); //
        }
      })
    }
    else{
      // ✅ reemplaza alert("Formulario incorrecto!")
      this.snackBar.open('⚠️ Formulario incorrecto. Completa usuario y password.', 'Cerrar', {
        duration: 2500,
        verticalPosition: 'top',
        horizontalPosition: 'right'
      });
      console.log("Form invalido!"); //
    }
  }


}
