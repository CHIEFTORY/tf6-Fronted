import { HttpInterceptorFn, HttpStatusCode } from '@angular/common/http';
import { catchError, throwError, EMPTY } from 'rxjs';
import { inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

export const loginInterceptorIntercepto: HttpInterceptorFn = (req, next) => {
  const snackBar = inject(MatSnackBar);

  const token = localStorage.getItem("token");
  let authReq = req;

  // ✅ NO agregar token en el login
  const isLoginEndpoint = req.url.includes('/authenticate');

  if (token && !isLoginEndpoint) {
    authReq = req.clone({
      withCredentials: true,
      headers: req.headers.set('Authorization', "Bearer " + token)
    });
  }

  return next(authReq).pipe(
    catchError(error => {

      // ✅ SI ES LOGIN: NO mostrar "No tienes permisos"
      // ✅ dejamos que el LoginComponent lo maneje
      if (isLoginEndpoint) {
        return throwError(() => error);
      }

      // ✅ Para el resto del sistema sí aplica "No tienes permisos"
      if (error.status === HttpStatusCode.Forbidden) {
        snackBar.open('🚫 No tienes permisos', 'Cerrar', {
          duration: 2500,
          verticalPosition: 'top',
          horizontalPosition: 'center',
          panelClass: ['snackbar-error']
        });

        return EMPTY; // se bloquea aquí solo para páginas protegidas
      }

      return throwError(() => error);
    })
  );
};
