import { Column, CreateDateColumn, DeleteDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { EmpresaEntity } from "../empresa/empresa.entity";

export enum EstadoTramite {
  EN_PROCESO = 'EN_PROCESO',
  TERMINADO = 'TERMINADO',
  DECLARADO = 'DECLARADO',
  PARA_COBRO = 'PARA_COBRO',
  COBRADO = 'COBRADO',
  ARCHIVO = 'ARCHIVO',
  INACTIVO = 'INACTIVO'
}
@Entity('tramite')
export class TramiteEntity {

    @PrimaryGeneratedColumn()
    id:number;

    @Column({
    type: 'enum',
    enum: EstadoTramite,
    default: EstadoTramite.EN_PROCESO
    })
    estado: EstadoTramite;
    

    @Column()
    fecha:Date;

    @Column({ type:"decimal" })
    monto:number;

    @ManyToOne(() => EmpresaEntity, empresa => empresa.tramites)
    empresa:EmpresaEntity;

    @CreateDateColumn()
    createdAt?:Date;

    @DeleteDateColumn()
    deletedAt?:Date

    @UpdateDateColumn()
    updatedAt?:Date
    
}
