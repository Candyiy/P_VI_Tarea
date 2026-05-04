import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { UsuarioEntity } from "../usuario/usuario.entity";

@Entity('pago')
export class PagoEntity {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  monto: number;

  @Column()
  descripcion: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;

  @ManyToOne(() => UsuarioEntity, usuario => usuario.pagos)
  usuario: UsuarioEntity;
}