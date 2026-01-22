import {Asesor} from './asesor';

export class Curso {


  id: number = 0;
  nombreCurso: string;
  descripcion: string;
  dificultad: string;
  fechaRegistrada: Date = new Date();
  asesores: Asesor[];


}
