import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EmpresaEntity } from 'src/models/empresa/empresa.entity';
import { Repository } from 'typeorm';

@Injectable()
export class EmpresaService {
    constructor(
        @InjectRepository(EmpresaEntity)
        private empresaRepository: Repository<EmpresaEntity>
    ){}
    
    async getAll(): Promise<EmpresaEntity[]>{
        return this.empresaRepository.find();
    }
    
    async findOne(id: number) {
        const empresa = await this.empresaRepository.findOne({
            where: { id }
            });
    
        if (!empresa) {
            throw new NotFoundException('empresa no encontrada');
        }
        return empresa;
    }
    
    async create(data: Partial<EmpresaEntity>) {
        const empresa = this.empresaRepository.create(data);
        return this.empresaRepository.save(empresa);
    }
    
    async update(id: number, data: Partial<EmpresaEntity>) {
        await this.empresaRepository.update(id, data);
        return this.findOne(id); 
    }
    
    async delete(id: number) {
        return this.empresaRepository.delete(id);
    }
}
