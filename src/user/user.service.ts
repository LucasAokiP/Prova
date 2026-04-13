import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cliente } from './user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(Cliente)
    private userRepository: Repository<Cliente>,
  ) {}

  create(cliente: Partial<Cliente>) {
    return this.userRepository.save(cliente);
  }

  findAll() {
    return this.userRepository.find();
  }

  findOne(id: number) {
    return this.userRepository.findOneBy({ id });
  }

  update(id: number, data: Partial<Cliente>) {
    return this.userRepository.update(id, data);
  }

  remove(id: number) {
    return this.userRepository.delete(id);
  }
}