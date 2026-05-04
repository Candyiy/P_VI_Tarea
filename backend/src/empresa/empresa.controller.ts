import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { EmpresaService } from './empresa.service';
import { EmpresaEntity } from 'src/models/empresa/empresa.entity';

@Controller('empresa')
export class EmpresaController {
    constructor(
        private readonly empresaService:EmpresaService
    ){}
        
    @Get()
    findAdll(){
        return this.empresaService.getAll();
    }

    @Get(':id')
    getOne(@Param('id') id: string) {
        return this.empresaService.findOne(Number(id));
    }
        
    @Post()
    create(@Body() body: Partial<EmpresaEntity>) {
        return this.empresaService.create(body);
    }
        
    @Put(':id')
    update(
        @Param('id') id: string,
        @Body() body: Partial<EmpresaEntity>
        ) {
            return this.empresaService.update(Number(id), body);
    }
        
    @Delete(':id')
    delete(@Param('id') id: string) {
                return this.empresaService.delete(Number(id));
    }
}
