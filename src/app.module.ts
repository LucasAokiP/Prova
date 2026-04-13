import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './user/user.module';
import { FilmeModule } from './filme/filme.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({

      type: 'mysql',

      host: 'localhost',

      port: 3306,

      username: 'root',

      password: 'root',

      database: 'cinema',

      autoLoadEntities: true,

      synchronize: true,
    }),

    UserModule,

    FilmeModule,
  ],
})
export class AppModule {}