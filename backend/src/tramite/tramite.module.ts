import { Module } from '@nestjs/common';
import { TramiteController } from './tramite.controller';
import { TramiteService } from './tramite.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TramiteEntity } from 'src/models/tramite/tramite.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TramiteEntity])],
  providers: [TramiteService],
  controllers: [TramiteController],
})
export class TramiteModule {}
