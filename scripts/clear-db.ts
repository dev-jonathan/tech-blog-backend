import { DataSource } from 'typeorm';

// Importar entidades
import { User } from '../src/modules/users/entities/user.entity';
import { Category } from '../src/modules/categories/entities/category.entity';
import { Article } from '../src/modules/articles/entities/article.entity';
import { Comment } from '../src/modules/comments/entities/comment.entity';

async function clearDatabase() {
  // Configurar DataSource
  const dataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || '127.0.0.1',
    port: parseInt(process.env.DB_PORT || '5433', 10),
    username: process.env.DB_USERNAME || 'user',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'nest_db',
    entities: [User, Category, Article, Comment],
    synchronize: false,
  });

  try {
    console.log('🔌 Conectando ao banco de dados...');
    await dataSource.initialize();
    console.log('✅ Conectado!\n');

    console.log('🗑️  Limpando todas as tabelas...');

    await dataSource.query(
      'TRUNCATE TABLE "comments", "articles", "categories", "users" RESTART IDENTITY CASCADE',
    );

    console.log('✅ Todas as tabelas limpas');

    console.log('\n🎉 Banco de dados limpo com sucesso!');
  } catch (error) {
    console.error('❌ Erro ao limpar banco:', error);
    process.exit(1);
  } finally {
    await dataSource.destroy();
    console.log('\n🔌 Conexão fechada.');
  }
}

clearDatabase();
