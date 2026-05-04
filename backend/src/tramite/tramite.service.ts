import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TramiteEntity } from 'src/models/tramite/tramite.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TramiteService {
    constructor(
            @InjectRepository(TramiteEntity)
            private tramiteRepository: Repository<TramiteEntity>
        ){}
    
        async getAll(): Promise<TramiteEntity[]>{
            return this.tramiteRepository.find();
        }
    
        async findOne(id: number) {
            const tramite = await this.tramiteRepository.findOne({
            where: { id }
            });
    
            if (!tramite) {
            throw new NotFoundException('Usuario no encontrada');
            }
    
            return tramite;
        }
    
        async create(data: Partial<TramiteEntity>) {
            const usuario = this.tramiteRepository.create(data);
            return this.tramiteRepository.save(usuario);
        }
    
        async update(id: number, data: Partial<TramiteEntity>) {
            await this.tramiteRepository.update(id, data);
            return this.findOne(id); 
        }
    
        async delete(id: number) {
            return this.tramiteRepository.delete(id);
        }
}
