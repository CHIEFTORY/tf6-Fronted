import {Curso} from './curso';

export class Leccion {
  id: number = 0;
  titulo: string;
  contenido: string;
  videoUrl: string;
  curso : Curso;
}
