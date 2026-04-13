import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Filme } from './filme.entity';
import { FilmeService } from './filme.service';
import { FilmeController } from './filme.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([Filme])
  ],
  controllers: [FilmeController],
  providers: [FilmeService],
})
export class FilmeModule {}
