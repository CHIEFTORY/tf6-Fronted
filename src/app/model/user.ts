
import {Role} from './role';

export class User {
  id: number = 0;
  username: string;
  password?: string;
  roles?: string[]; // Los roles en TypeScript suelen ser un array, no un Set

}
