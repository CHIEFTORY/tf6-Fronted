import {User} from './user';
import {Curso} from './curso';

export class Progreso {
  id: number;
  estado: string;
  fechaInscripcion: Date = new Date();
  completado: boolean;
  curso: Curso;
  user : User;
}
