export class ResponseDto {
  jwt: string;
  roles: string[];
  userId?: number; // Agrega esta línea si tu backend lo devuelve
  username?: string


}
