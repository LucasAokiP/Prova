import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './user/user.module';
import { FilmeModule } from './filme/filme.module';

// Decorator que define um módulo principal no NestJS
@Module({
  imports: [
    // 🔹 Aqui acontece a conexão com o banco de dados
    TypeOrmModule.forRoot({

      // Tipo do banco (mysql, postgres, sqlite, etc)
      type: 'mysql',

      // Endereço do banco (localhost = sua máquina)
      host: 'localhost',

      // Porta padrão do MySQL
      port: 3306,

      // Usuário do banco
      username: 'root',

      // Senha do banco
      password: '123456',

      // Nome do banco de dados
      database: 'meu_banco',

      // 🔹 Carrega automaticamente todas as entidades do projeto
      autoLoadEntities: true,

      // 🔹 Cria as tabelas automaticamente com base nas entities
      // ⚠️ NÃO usar em produção (pode apagar dados)
      synchronize: true,
    }),

    // 🔹 Importa o módulo de usuário (onde estão as regras e rotas)
    UserModule,

    // 🔹 Importa o módulo de filme (onde estão as regras e rotas)
    FilmeModule,
  ],
})
export class AppModule {}