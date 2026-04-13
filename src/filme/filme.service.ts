import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Filme } from './filme.entity';

@Injectable()
export class FilmeService {
  constructor(
    @InjectRepository(Filme)
    private filmeRepository: Repository<Filme>,
  ) {}

  create(filme: Partial<Filme>) {
    return this.filmeRepository.save(filme);
  }

  findAll() {
    return this.filmeRepository.find();
  }

  findOne(id: number) {
    return this.filmeRepository.findOneBy({ id });
  }

  update(id: number, data: Partial<Filme>) {
    return this.filmeRepository.update(id, data);
  }

  remove(id: number) {
    return this.filmeRepository.delete(id);
  }
}
