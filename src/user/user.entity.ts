import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('clientes')
export class Cliente {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'numeric' })
  cliente!: number;

  @Column({ type: 'char', length: 30 })
  nome!: string;

  @Column({ type: 'char', length: 40 })
  endereco!: string;

  @Column({ type: 'char', length: 15 })
  fone!: string;
}