import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('filmes')
export class Filme {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'int' })
  filme!: number;

  @Column({ type: 'tinyint' })
  estilo!: number;

  @Column({ type: 'char', length: 30 })
  nome!: string;

  @Column({ type: 'char', length: 4 })
  ano!: string;

  @Column({ type: 'char', length: 3 })
  duracao!: string;

  @Column({ type: 'char', length: 45 })
  foto!: string;

  @Column({ type: 'longtext' })
  sinopse!: string;

  @Column({ type: 'char', length: 45 })
  video!: string;
}
