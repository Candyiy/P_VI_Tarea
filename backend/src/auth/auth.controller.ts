import { Body, Controller, Get, Post, Req, Res, UseGuards } from '@nestjs/common';
import type { Response } from 'express';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { CreateUsuarioDto } from 'src/usuario/dto/usuarioDto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService
  ) {}

  @Post('login')
  async login(@Body() dto: LoginDto, @Res() res: Response) {
    const user = await this.authService.validateUser(
      dto.email,
      dto.password,
    );

    if (!user) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    const token = await this.authService.login(user);

    res.cookie('token', token.access_token, {
      httpOnly: true,
      secure: false,
      sameSite: 'strict',
    });

    return res.json({ message: 'Login exitoso',
      user,
      token: token.access_token
     });
  }

    @Post('register')
    async register(@Body() dto: CreateUsuarioDto) {
    const user = await this.authService.register(dto);

    return {
        message: 'Usuario registrado',
        user,
    };
    }

    @UseGuards(JwtAuthGuard)
    @Get('me')
    me(@Req() req) {
      console.log('meeeee:'+req.user)
      return req.user;
    }
}