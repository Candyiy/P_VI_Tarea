import { Column, CreateDateColumn, DeleteDateColumn, Entity, ManyToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { UsuarioEntity } from "../usuario/usuario.entity";
import { TramiteEntity } from "../tramite/tramite.entity";

@Entity('empresa')
export class EmpresaEntity {
    @PrimaryGeneratedColumn()
    id:number

    @Column()
    nombre:string

    @Column()
    descripocion:string

    @ManyToOne(()=> UsuarioEntity,usuario => usuario.empresas)
    usuario:UsuarioEntity;

    @CreateDateColumn()
    createdAt?:Date;

    @DeleteDateColumn()
    deletedAt?:Date

    @UpdateDateColumn()
    updatedAt?:Date

    @OneToMany(() => TramiteEntity, tramite => tramite.empresa)
    tramites: TramiteEntity[];

}
