// src/app/app.config.ts

import {
  ApplicationConfig,
  importProvidersFrom,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection
} from '@angular/core';
import { provideRouter } from '@angular/router';


import { routes } from './app.routes';
import {provideHttpClient, withInterceptors} from '@angular/common/http';
import {loginInterceptorIntercepto} from './interceptor/login-interceptor-interceptor';
import {MatDialogModule} from '@angular/material/dialog';
import {MatSnackBarModule} from '@angular/material/snack-bar';


export const appConfig: ApplicationConfig = {
  providers: [
    importProvidersFrom(MatDialogModule),
    importProvidersFrom(MatSnackBarModule),

    provideBrowserGlobalErrorListeners(),

    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes), provideHttpClient(withInterceptors([loginInterceptorIntercepto])),
  ]
};
