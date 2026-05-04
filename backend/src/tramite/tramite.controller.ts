import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { TramiteService } from './tramite.service';
import { TramiteEntity } from 'src/models/tramite/tramite.entity';

@Controller('tramite')
export class TramiteController {

    constructor(
            private readonly tramiteService:TramiteService
        ){}
    
        @Get()
        findAdll(){
            return this.tramiteService.getAll();
        }
    
        @Get(':id')
        getOne(@Param('id') id: string) {
            return this.tramiteService.findOne(Number(id));
        }
    
        @Post()
        create(@Body() body: Partial<TramiteEntity>) {
            return this.tramiteService.create(body);
        }
    
        @Put(':id')
        update(
            @Param('id') id: string,
            @Body() body: Partial<TramiteEntity>
        ) {
            return this.tramiteService.update(Number(id), body);
        }
    
        @Delete(':id')
        delete(@Param('id') id: string) {
            return this.tramiteService.delete(Number(id));
        }

}
