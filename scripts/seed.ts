import { DataSource } from 'typeorm';
import * as fs from 'fs';
import * as path from 'path';

// Importar entidades
import { User } from '../src/modules/users/entities/user.entity';
import { Category } from '../src/modules/categories/entities/category.entity';
import { Article } from '../src/modules/articles/entities/article.entity';
import { Comment } from '../src/modules/comments/entities/comment.entity';

async function seed() {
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

    // Ler arquivo JSON
    const jsonPath = path.join(__dirname, '../assets/db.json');
    const data = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));

    // Limpar dados existentes (em ordem de dependência)
    console.log('🗑️  Limpando dados existentes...');
    await dataSource.query(
      'TRUNCATE TABLE "comments", "articles", "categories", "users" RESTART IDENTITY CASCADE',
    );
    console.log('✅ Dados limpos!\n');

    // Inserir usuários
    console.log('👥 Inserindo usuários...');
    const userRepository = dataSource.getRepository(User);
    for (const userData of data.users) {
      const user = userRepository.create(userData);
      await userRepository.save(user);
    }
    console.log(`✅ ${data.users.length} usuários inseridos!\n`);

    // Inserir categorias
    console.log('🏷️  Inserindo categorias...');
    const categoryRepository = dataSource.getRepository(Category);
    for (const categoryData of data.categories) {
      const category = categoryRepository.create(categoryData);
      await categoryRepository.save(category);
    }
    console.log(`✅ ${data.categories.length} categorias inseridas!\n`);

    // Inserir artigos
    console.log('📰 Inserindo artigos...');
    const articleRepository = dataSource.getRepository(Article);
    for (const articleData of data.articles) {
      const article = articleRepository.create(articleData);
      await articleRepository.save(article);
    }
    console.log(`✅ ${data.articles.length} artigos inseridos!\n`);

    // Inserir comentários
    console.log('💬 Inserindo comentários...');
    const commentRepository = dataSource.getRepository(Comment);
    for (const commentData of data.comments) {
      const comment = commentRepository.create(commentData);
      await commentRepository.save(comment);
    }
    console.log(`✅ ${data.comments.length} comentários inseridos!\n`);

    console.log('🎉 Seed concluído com sucesso!');
    console.log('\n📊 Resumo:');
    console.log(`   - ${data.users.length} usuários`);
    console.log(`   - ${data.categories.length} categorias`);
    console.log(`   - ${data.articles.length} artigos`);
    console.log(`   - ${data.comments.length} comentários`);
  } catch (error) {
    console.error('❌ Erro ao executar seed:', error);
    process.exit(1);
  } finally {
    await dataSource.destroy();
    console.log('\n🔌 Conexão fechada.');
  }
}

seed();
