// src/app/components/registrar-nuevo/registrar-nuevo.ts
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCard, MatCardContent, MatCardTitle } from '@angular/material/card';
import { MatFormField, MatInput, MatLabel, MatError } from '@angular/material/input';
import {MatButton, MatIconButton} from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { RegisterService } from '../../services/register-service';
import { RequestDto } from '../../model/request-dto';
import {NgIf} from '@angular/common';
import {MatIcon, MatIconModule} from '@angular/material/icon'; // Still uses RequestDto

@Component({
  selector: 'app-registrar-nuevo',
  imports: [
    MatCard,
    MatCardTitle,
    MatCardContent,
    ReactiveFormsModule,
    MatFormField,
    MatLabel,
    MatInput,
    MatButton,
    RouterLink,
    MatError,
    NgIf,
    MatIconButton,
    MatIcon,
    MatIconModule
  ],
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

  constructor() {
    this.registrationForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
    }, { validators: this.passwordMatchValidator });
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


  onSubmit() {
    if (this.registrationForm.valid) {
      const registerRequestDto: RequestDto = {
        username: this.registrationForm.value.username,
        password: this.registrationForm.value.password
      };

      this.registerService.register(registerRequestDto).subscribe({
        next: (response: string) => { // <--- Change type to string if you use Option 2
          console.log('Registration successful:', response); // response will be the string "User registered successfully!"
          alert('Registro exitoso! Ahora puedes iniciar sesión.');
          this.router.navigate(['/login']);
        },
        error: (error) => {
          console.error('Registration failed:', error);
          alert('Error en el registro. Por favor, inténtelo de nuevo.');
          // Puedes añadir lógica para mostrar mensajes de error más específicos
        }
      });
    } else {
      alert('Por favor, completa todos los campos correctamente.');
      console.log('Form is invalid:', this.registrationForm.errors);
    }
  }
}
