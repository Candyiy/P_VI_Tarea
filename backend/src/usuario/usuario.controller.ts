import { Body, Controller, Delete, Get, Injectable, Param, Post, Put } from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { UsuarioEntity } from 'src/models/usuario/usuario.entity';
import { CreateUsuarioDto } from './dto/usuarioDto';
import { JwtService } from '@nestjs/jwt';

@Controller('usuario')
export class UsuarioController {
    constructor(
        private readonly usuarioService:UsuarioService,
    ){}

    @Get()
    findAdll(){
        return this.usuarioService.getAll();
    }

    @Get(':id')
    getOne(@Param('id') id: string) {
        return this.usuarioService.findOne(Number(id));
    }

    @Post()
    create(@Body() body: CreateUsuarioDto) {
        return this.usuarioService.create(body);
    }

    @Put(':id')
    update(
        @Param('id') id: string,
        @Body() body: Partial<UsuarioEntity>
    ) {
        return this.usuarioService.update(Number(id), body);
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.usuarioService.delete(Number(id));
    }

}
