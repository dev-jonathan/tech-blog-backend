import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Habilitar CORS para frontend local
  app.enableCors({
    origin: ['http://localhost:5173', 'http://localhost:3001'], // Vite e outras portas comuns
    credentials: true,
  });

  // Configuração do Swagger
  const config = new DocumentBuilder()
    .setTitle('Tech Blog API')
    .setDescription(
      'API REST para gerenciamento de blog com artigos, usuários, categorias e comentários',
    )
    .setVersion('1.0')
    .addTag('users', 'Gerenciamento de usuários e autenticação')
    .addTag('articles', 'CRUD de artigos com slug e excerpt automáticos')
    .addTag('categories', 'Gerenciamento de categorias')
    .addTag('comments', 'Sistema de comentários aninhados')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = parseInt(process.env.PORT || '3000', 10);
  await app.listen(port);
  console.log(`Running on: http://localhost:${port}`);
  console.log(`Docs Swagger: http://localhost:${port}/api/docs`);
}
bootstrap();
