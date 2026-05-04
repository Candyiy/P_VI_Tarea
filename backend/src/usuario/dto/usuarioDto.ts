/////npm install --save @nestjs/typeorm typeorm mysql2 class-validator class-transformer

import { IsEmail, IsEnum, IsString, MinLength } from 'class-validator';

export class CreateUsuarioDto {
  @IsString()
  nombre: string;

  @IsEmail()
  email: string;

  @MinLength(6)
  password: string;

  @IsEnum(['ADMIN', 'EMPRESA', 'USUARIO'])
  rol: 'ADMIN' | 'EMPRESA' | 'USUARIO';
}