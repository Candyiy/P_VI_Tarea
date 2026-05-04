import { Injectable } from "@nestjs/common";
import { UsuarioEntity } from "src/models/usuario/usuario.entity";
import { UsuarioService } from "src/usuario/usuario.service";
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { CreateUsuarioDto } from "src/usuario/dto/usuarioDto";
import { LoginDto } from "./dto/login.dto";

@Injectable()
export class AuthService {
  constructor(
    private usuarioService: UsuarioService,
    private jwtService: JwtService
  ) {}

  async validateUser(email: string, password: string) {
    
    console.log('EMAIL:', email);

    const user = await this.usuarioService.findByEmail(email);

    if (!user) return null;

    console.log('RAW PASSWORD:', JSON.stringify(password));
    console.log('LENGTH:', password.length);
    console.log('HASH:', user.password);

    const result = await bcrypt.compare(password, user.password);

    console.log('RESULT:', result);

    if (!result) {
      return null; // 👈 AQUÍ está el fix importante
    }

    return user;

    /*const user = await this.usuarioService.findByEmail(email);

    if (!user) return null;

    const isMatch = await bcrypt.compare(password, user.password);

    console.log('RAW PASSWORD:', password);
    console.log('USER HASH:', user.password);

    console.log('COMPARE SYNC:'+
      await bcrypt.compare(password, user.password)
    );
    if (!isMatch) return null;


    return user;*/
  }
  

  async login(user: UsuarioEntity) {
    const payload = { sub: user.id, rol: user.rol };   
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async register(data: CreateUsuarioDto) {
    const exists = await this.usuarioService.findByEmail(data.email);

    if (exists) {
        throw new Error('El email ya existe');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await this.usuarioService.create({
        ...data,
        password: hashedPassword,
    });

    return user;
  }

}