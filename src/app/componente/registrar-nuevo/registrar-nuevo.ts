// src/app/components/registrar-nuevo/registrar-nuevo.ts
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCard, MatCardContent, MatCardTitle } from '@angular/material/card';
import {MatFormField, MatInput, MatLabel, MatError, MatInputModule} from '@angular/material/input';
import {MatButton, MatButtonModule, MatIconButton} from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { RegisterService } from '../../services/register-service';
import { RequestDto } from '../../model/request-dto';
import {NgIf} from '@angular/common';
import {MatIcon, MatIconModule} from '@angular/material/icon';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSnackBar, MatSnackBarModule} from '@angular/material/snack-bar'; // Still uses RequestDto

@Component({
  selector: 'app-registrar-nuevo',
  imports: [
    MatCard,
    MatCardTitle,
    MatCardContent,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    RouterLink,
    MatError,
    NgIf,
    MatSnackBarModule
  ]
  ,
  templateUrl: './registrar-nuevo.html',
  styleUrl: './registrar-nuevo.css'
})
export class RegistrarNuevo {
  registrationForm: FormGroup;
  fb: FormBuilder = inject(FormBuilder);
  router: Router = inject(Router);
  registerService: RegisterService = inject(RegisterService);
  hidePassword = true; // New property for password visibility
  hideConfirmPassword = true; // New property for confirm password visibility
  snackBar: MatSnackBar = inject(MatSnackBar);

  constructor() {
    this.registrationForm = this.fb.group({
      username: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern(/^\S+$/) // ✅ sin espacios
      ]],
      password: ['', [
        Validators.required,
        Validators.minLength(6),
        Validators.pattern(/^\S+$/) // ✅ sin espacios
      ]],
      confirmPassword: ['', [
        Validators.required,
        Validators.pattern(/^\S+$/) // ✅ sin espacios
      ]],
    }, { validators: this.passwordMatchValidator });
  }
  showSnack(message: string, type: 'success' | 'error' | 'info' = 'info') {
    this.snackBar.open(message, 'Cerrar', {
      duration: 2500,
      horizontalPosition: 'center',
      verticalPosition: 'top',
      panelClass: [`snack-${type}`]
    });
  }



  passwordMatchValidator(form: FormGroup) {
    return form.get('password')?.value === form.get('confirmPassword')?.value
      ? null : { 'mismatch': true };
  }

  togglePasswordVisibility(field: string) {
    if (field === 'password') {
      this.hidePassword = !this.hidePassword;
    } else if (field === 'confirmPassword') {
      this.hideConfirmPassword = !this.hideConfirmPassword;
    }
  }
  removeSpaces(field: 'username' | 'password' | 'confirmPassword') {
    const control = this.registrationForm.get(field);
    if (!control) return;

    const value = control.value || '';

    // ✅ elimina espacios en blanco (todos)
    const cleanValue = value.replace(/\s+/g, '');

    if (value !== cleanValue) {
      control.setValue(cleanValue, { emitEvent: false });
    }
  }



  onSubmit() {
    // ✅ marcar todos como tocados para que salgan los errores
    this.registrationForm.markAllAsTouched();

    // ✅ primero valida mismatch
    if (this.registrationForm.errors?.['mismatch']) {
      this.showSnack('Las contraseñas no coinciden.', 'error');
      return;
    }

    // ✅ validación general
    if (this.registrationForm.invalid) {
      this.showSnack('Completa correctamente los campos.', 'error');
      return;
    }

    // ✅ Limpieza final
    const cleanUsername = (this.registrationForm.value.username || '').trim();
    const cleanPassword = (this.registrationForm.value.password || '').trim();

    this.registrationForm.patchValue({
      username: cleanUsername,
      password: cleanPassword
    });

    const registerRequestDto: RequestDto = {
      username: cleanUsername,
      password: cleanPassword
    };

    this.registerService.register(registerRequestDto).subscribe({
      next: (response: string) => {
        console.log('Registration successful:', response);
        this.showSnack('✅ Registro exitoso. Ahora inicia sesión.', 'success');
        this.router.navigate(['/login']);
      },
      error: (error) => {
        console.error('Registration failed:', error);

        // ✅ Backend apagado / CORS / sin conexión
        if (error.status === 0) {
          this.showSnack('❌ No se pudo conectar al servidor.', 'error');
          return;
        }

        let backendMessage = '';

        // ✅ Caso 1: backend devuelve objeto JSON
        if (error?.error?.message) {
          backendMessage = error.error.message;
        }

        // ✅ Caso 2: backend devuelve string JSON
        else if (typeof error?.error === 'string') {
          try {
            const parsed = JSON.parse(error.error);
            backendMessage = parsed?.message || error.error;
          } catch {
            backendMessage = error.error;
          }
        }

        // ✅ Caso 3: fallback
        else {
          backendMessage = '❌ Error en el registro. Inténtalo nuevamente.';
        }

        // ✅ Mensaje específico para usuario duplicado
        if (
          backendMessage.toLowerCase().includes('already taken') ||
          backendMessage.toLowerCase().includes('already exists') ||
          backendMessage.toLowerCase().includes('ya existe')
        ) {
          this.showSnack('⚠️ Ese nombre de usuario ya está registrado.', 'error');
          return;
        }

        // ✅ Mostrar mensaje del backend
        this.showSnack(backendMessage, 'error');
      }


    });
  }


}
