

import {RouterModule, Routes} from '@angular/router';

import { Home } from './componente/home/home';
import { About } from './componente/about/about';


import { FAQ } from './componente/faq/faq';
import { PrivacyPolicy } from './componente/privacy-policy/privacy-policy';
import {CursoListarComponent} from './componente/curso-listar-component/curso-listar-component';
import {RankingListarComponent} from './componente/ranking-listar-component/ranking-listar-component';
import {LeccionListarComponent} from './componente/leccion-listar-component/leccion-listar-component';
import {CursoNuevoEditComponent} from './componente/curso-nuevo-edit-component/curso-nuevo-edit-component';
import {LoginComponent} from './componente/login-component/login-component';
import {LeccionNuevoEditComponent} from './componente/leccion-nuevo-edit-component/leccion-nuevo-edit-component';
import {ProgresoListarComponent} from './componente/progreso-listar-component/progreso-listar-component';
import {ProgresoNuevo} from './componente/progreso-nuevo/progreso-nuevo';
import {Mantenimiento} from './componente/mantenimiento/mantenimiento';
import {RegistrarNuevo} from './componente/registrar-nuevo/registrar-nuevo';
import {LeccionesUser} from './componente/lecciones-user/lecciones-user';
import {NgModule} from '@angular/core';
import {AsesorListar} from './componente/asesor-listar/asesor-listar';
import {AsesorNuevoEdit} from './componente/asesor-nuevo-edit/asesor-nuevo-edit';
import {UserEdit} from './componente/user-edit/user-edit';
import {UserList} from './componente/user-list/user-list';
import {CursosDemo} from './componente/cursos-demo/cursos-demo';



export const routes: Routes = [
  {path:'home',component: Home},
  {path:'nosotros', component: About},
  {path:'curso', component: CursoListarComponent},
  {path:'leccion', component: LeccionListarComponent},
  {path:'MisCursos', component: ProgresoListarComponent},
  {path:'leccion-user', component: LeccionesUser},
  {path:'leccion-user/:id', component: LeccionesUser },
  {path:'userPerfil', component: UserEdit},
  {path:'cursosdemo', component: CursosDemo },

  {path:'user', component: UserList },

  {path:'asesor', component: AsesorListar },
  {path:'nuevo-asesor', component: AsesorNuevoEdit},
  {path:'nuevo-asesor/:id', component: AsesorNuevoEdit},

  {path:'nuevo-leccion', component: LeccionNuevoEditComponent},
  {path:'nuevo-leccion/:id', component: LeccionNuevoEditComponent},

  {path:'nuevo-edit', component: CursoNuevoEditComponent},
  {path:'nuevo-edit/:id', component: CursoNuevoEditComponent},

  {path:'nuevo-delete/:id', component: CursoNuevoEditComponent},


  {path:'register',component:RegistrarNuevo},
  {path: 'matricula',component:ProgresoNuevo},
  {path: 'login', component:LoginComponent},
  {path: '', component:LoginComponent, pathMatch: 'full'},


  {path:'cursos/:cursoId/lecciones', component: LeccionListarComponent },

  {path:'ranking', component: RankingListarComponent },

  {path:'preguntas-frecuentes', component: FAQ}, //
  {path:'politica-privacidad', component: PrivacyPolicy},
  {path:'mantenimiento', component: Mantenimiento},
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule { }
