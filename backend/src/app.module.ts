import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuarioService } from './usuario/usuario.service';
import { UsuarioModule } from './usuario/usuario.module';
import { EmpresaService } from './empresa/empresa.service';
import { EmpresaModule } from './empresa/empresa.module';
import { TramiteService } from './tramite/tramite.service';
import { TramiteModule } from './tramite/tramite.module';
import { PagoModule } from './pago/pago.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuarioEntity } from './models/usuario/usuario.entity';
import { EmpresaEntity } from './models/empresa/empresa.entity';
import { TramiteEntity } from './models/tramite/tramite.entity';
import { AuthModule } from './auth/auth.module';
import { PagoEntity } from './models/pago/pago.entity';

@Module({
  imports: [
    UsuarioModule, 
    EmpresaModule, 
    TramiteModule, 
    PagoModule,
    AuthModule,
    //ConfigModule.forRoot({isGlobal:true}),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'dbtarea',
      entities: [
        UsuarioEntity,
        EmpresaEntity,
        TramiteEntity,
        PagoEntity
      ],
      synchronize: true,
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
