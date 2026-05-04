import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      // 👇 SI USAS COOKIE (como tú)
      jwtFromRequest: ExtractJwt.fromExtractors([
        (req) => req?.cookies?.token,
      ]),

      ignoreExpiration: false,
      secretOrKey: 'SECRET_KEY', // usa .env en producción
    });
  }

  async validate(payload: any) {
    console.log('PAYLOAD JWT:', payload);

    return {
      userId: payload.sub,
      email: payload.email,
      rol: payload.rol,
    };
  }
}