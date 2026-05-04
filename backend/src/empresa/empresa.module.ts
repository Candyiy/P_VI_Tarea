import { Module } from '@nestjs/common';
import { EmpresaController } from './empresa.controller';
import { TypeOrmModule } from '@nestjs/typeorm';

import { EmpresaEntity } from 'src/models/empresa/empresa.entity';
import { EmpresaService } from './empresa.service';

@Module({
  imports: [TypeOrmModule.forFeature([EmpresaEntity])],
  providers: [EmpresaService],
  controllers: [EmpresaController],
})
export class EmpresaModule {}
