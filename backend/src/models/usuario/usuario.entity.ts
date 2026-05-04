import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { EmpresaEntity } from "../empresa/empresa.entity";
import { PagoEntity } from "../pago/pago.entity";

@Entity('usuario')
export class UsuarioEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    nombre:string;

    @Column()
    email:string;

    @Column()
    password:string;

    @Column()
    rol: 'ADMIN' | 'EMPRESA' | 'USUARIO';

    @CreateDateColumn()
    createdAt?:Date;

    @DeleteDateColumn()
    deletedAt?:Date

    @UpdateDateColumn()
    updatedAt?:Date

    @OneToMany(()=> EmpresaEntity,empresa => empresa.usuario)
    empresas:EmpresaEntity[];

    @OneToMany(() => PagoEntity, pago => pago.usuario)
    pagos: PagoEntity[];
}
