import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UsuarioEntity } from 'src/models/usuario/usuario.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsuarioService {
    constructor(
        @InjectRepository(UsuarioEntity)
        private usuarioRepository: Repository<UsuarioEntity>
    ){}

    async getAll(): Promise<UsuarioEntity[]>{
        return this.usuarioRepository.find();
    }

    async findOne(id: number) {
        const usuario = await this.usuarioRepository.findOne({
        where: { id }
        });

        if (!usuario) {
        throw new NotFoundException('Usuario no encontrada');
        }

        return usuario;
    }

    async create(data: Partial<UsuarioEntity>) {
        const usuario = this.usuarioRepository.create(data);

        return this.usuarioRepository.save(usuario);
    }

    async update(id: number, data: Partial<UsuarioEntity>) {
        await this.usuarioRepository.update(id, data);
        return this.findOne(id); 
    }

    async findByEmail(email: string) {
        const xd = await this.usuarioRepository.findOne({
            where: { email: email.trim() }
        });
        return xd;
    }

    async delete(id: number) {
        return this.usuarioRepository.delete(id);
    }


}
