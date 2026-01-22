// user-edit.ts
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { HttpResponse } from '@angular/common/http';

import { User } from '../../model/user';
import { UsuarioService } from '../../services/usuario-service';

@Component({
  selector: 'app-profile-edit',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatChipsModule,
    MatIconModule
  ],
  templateUrl: './user-edit.html',
  styleUrl: './user-edit.css'
})
export class UserEdit implements OnInit {
  userForm: FormGroup;
  currentUser: User | null = null;
  userRoles: string[] = [];
  profileImagePreview: string | ArrayBuffer | null = null;
  selectedFile: File | null = null;

  private fb: FormBuilder = inject(FormBuilder);
  private router: Router = inject(Router);
  private userService: UsuarioService = inject(UsuarioService);

  constructor() {
    this.userForm = this.fb.group({
      id: [{ value: '', disabled: true }],
      username: ['', Validators.required],
      password: [''],
    });
  }

  ngOnInit(): void {
    this.loadCurrentUser();
    this.loadProfileImage(); // Carga la imagen de perfil al iniciar
  }

  loadCurrentUser(): void {
    const userId = localStorage.getItem('userId');
    if (userId) {
      this.userService.getUserById(Number(userId)).subscribe({
        next: (user) => {
          this.currentUser = user;
          this.userForm.patchValue({
            id: user.id,
            username: user.username,
          });
          this.userRoles = user.roles || [];
          console.log('Current User Data:', this.currentUser);
        },
        error: (error) => {
          console.error('Error fetching current user:', error);
          alert('Error al cargar datos del usuario: ' + (error.error?.message || 'Error desconocido'));
        }
      });
    } else {
      console.warn('No user ID found in localStorage. Cannot fetch user details for edit.');
      this.router.navigate(['/login']);
    }
  }

  // Maneja la selección del archivo
  onFileSelected(event: Event): void {
    const element = event.currentTarget as HTMLInputElement;
    let fileList: FileList | null = element.files;
    if (fileList && fileList.length > 0) {
      this.selectedFile = fileList[0];
      this.previewProfileImage(this.selectedFile); // Muestra la previsualización
      this.saveProfileImageToLocalStorage(this.selectedFile); // Guarda la imagen
    }
  }

  // Muestra una previsualización de la imagen seleccionada
  previewProfileImage(file: File): void {
    const reader = new FileReader();
    reader.onload = () => {
      this.profileImagePreview = reader.result;
    };
    reader.readAsDataURL(file);
  }

  // Guarda la imagen en localStorage (TU CÓDIGO)
  saveProfileImageToLocalStorage(file: File): void {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        try {
          // Usa el ID del usuario para hacer la clave única
          const userId = localStorage.getItem('userId');
          if (userId) {
            localStorage.setItem(`profileImage_${userId}`, reader.result);
            alert('Foto de perfil guardada localmente.');
          } else {
            alert('No se pudo guardar la foto: ID de usuario no encontrado.');
          }
        } catch (e) {
          console.error('Error al guardar la imagen en localStorage:', e);
          alert('Error al guardar la imagen. Puede que el tamaño sea muy grande.');
        }
      }
    };
    reader.readAsDataURL(file);
  }

  // Carga la imagen de perfil del localStorage al iniciar el componente
  loadProfileImage(): void {
    const userId = localStorage.getItem('userId');
    if (userId) {
      const storedImage = localStorage.getItem(`profileImage_${userId}`);
      if (storedImage) {
        this.profileImagePreview = storedImage;
      }
    }
  }

  // Quita la foto de perfil y la elimina de localStorage
  removeProfileImage(): void {
    const userId = localStorage.getItem('userId');
    if (userId) {
      localStorage.removeItem(`profileImage_${userId}`);
      this.profileImagePreview = null;
      this.selectedFile = null;
      alert('Foto de perfil eliminada localmente.');
    }
  }

  saveChanges(): void {
    if (this.userForm.valid && this.currentUser) {
      const updatedUser: User = {
        id: this.currentUser.id,
        username: this.userForm.value.username,
        password: '',
      };

      // Solo incluye la contraseña si se proporciona explícitamente y no está vacía
      if (this.userForm.value.password && this.userForm.value.password.trim() !== '') {
        updatedUser.password = this.userForm.value.password;
      } else {

        delete updatedUser.password;
      }

      this.userService.updateUser(updatedUser).subscribe({
        next: (response: HttpResponse<User>) => { // Ahora response es HttpResponse<User>
          console.log('User updated successfully:', response.body);
          alert('Perfil actualizado con éxito!');

          // *** Lógica para ACTUALIZAR EL TOKEN JWT ***
          const newAuthHeader = response.headers.get('Authorization');
          if (newAuthHeader && newAuthHeader.startsWith('Bearer ')) {
            const newToken = newAuthHeader.substring(7);
            localStorage.setItem('token', newToken); // ¡ACTUALIZA EL TOKEN EN LOCALSTORAGE!
            console.log("Nuevo token JWT almacenado en localStorage.");
          } else {
            console.warn("No se recibió un nuevo encabezado de autorización. El token no fue actualizado.");
          }

          // Actualiza el username en localStorage si ha cambiado
          if (updatedUser.username !== localStorage.getItem('username')) {
            localStorage.setItem('username', updatedUser.username);
            console.log("Username actualizado en localStorage.");
          }

          this.currentUser = response.body;
          this.userRoles = this.currentUser?.roles || [];

        },
        error: (error) => {
          console.error('Error updating user:', error);
          alert('Error al actualizar el perfil: ' + (error.error?.message || 'Error desconocido'));
        }
      });
    } else {
      alert('Por favor, corrige los errores del formulario.');
    }
  }

  onCancel(): void {
    this.router.navigate(['/home']);
  }
  // New method to confirm account deletion
  confirmDeleteAccount(): void {
    if (confirm('¿Estás seguro de que quieres eliminar tu cuenta? Esta acción es irreversible.')) {
      this.deleteAccount();
    }
  }

  // New method to delete the account
  deleteAccount(): void {
    const userId = localStorage.getItem('userId');
    if (userId && this.currentUser) {
      this.userService.deleteUser(this.currentUser.id).subscribe({
        next: () => {
          alert('Tu cuenta ha sido eliminada con éxito.');
          // Clear local storage and navigate to login
          localStorage.clear();
          this.router.navigate(['/login']);
        },
        error: (error) => {
          console.error('Error deleting account:', error);
          alert('Error al eliminar la cuenta: ' + (error.error?.message || 'Error desconocido'));
        }
      });
    } else {
      alert('No se encontró el ID de usuario para eliminar la cuenta.');
    }
  }

}
