# 🚀 Tech Blog Backend - API REST

<p align="center">
  <img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" />
</p>

![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=flat-square&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![TypeORM](https://img.shields.io/badge/TypeORM-FE0803?style=flat-square&logo=typeorm&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=flat-square&logo=postgresql&logoColor=white)
![Swagger](https://img.shields.io/badge/Swagger-85EA2D?style=flat-square&logo=swagger&logoColor=black)

API REST completa para blog técnico com arquitetura modular, Clean Architecture e documentação Swagger.

## Demo


[![Watch Demo](https://img.youtube.com/vi/7RCv6NP4y4g/0.jpg)](https://youtu.be/7RCv6NP4y4g)

Clique na miniatura para assistir


---

## 📋 Índice

- [Sobre](#sobre)
- [Funcionalidades](#funcionalidades)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Executando](#executando)
- [Documentação da API](#documentação-da-api)
- [Testes](#testes)
- [Scripts Disponíveis](#scripts-disponíveis)

---

## 📖 Sobre

Backend desenvolvido em **NestJS** com **TypeORM** e **PostgreSQL**, seguindo princípios de Clean Architecture e boas práticas de desenvolvimento:

- ✅ **Modular**: Cada domínio (users, articles, comments) é um módulo isolado
- ✅ **Validação**: DTOs com class-validator para validação automática
- ✅ **Documentação**: Swagger/OpenAPI completo e interativo
- ✅ **Autorização**: Sistema de ownership (apenas autor pode editar/deletar)
- ✅ **Seeds**: Popular banco automaticamente com dados de teste
- ✅ **TypeScript**: 100% type-safe

---

## ✨ Funcionalidades

### 👥 Usuários

- Criação de usuários
- Login simples (sem JWT - dev mode)
- Perfis com avatar e role (USER/ADMIN)
- Relacionamento com artigos e comentários

### 📰 Artigos

- CRUD completo de artigos
- **Geração automática de slugs** (URL-friendly)
- **Geração automática de excerpts** (resumos de 297 caracteres)
- Relacionamento com autor e categoria
- Busca por slug ou ID
- Paginação
- **Autorização**: apenas autor pode editar/deletar seus próprios dados

### 🏷️ Categorias

- Listagem e busca de categorias
- Criação de novas categorias
- Relacionamento com artigos

### 💬 Comentários

- Comentários em artigos
- **Comentários aninhados** (respostas a respostas)
- Deleção em cascata (deletar artigo remove comentários)
- **Autorização**: apenas autor pode deletar

---

## 📁 Estrutura Resumida do Projeto

```
backend/
├── src/
│   ├── modules/
│   │   ├── users/
│   │   │   ├── dto/
│   │   │   │   ├── create-user.dto.ts
│   │   │   │   └── login.dto.ts
│   │   │   ├── entities/
│   │   │   │   └── user.entity.ts
│   │   │   ├── users.controller.ts
│   │   │   ├── users.service.ts
│   │   │   └── users.module.ts
│   │   │
│   │   ├── articles/
│   │   │   ├── dto/
│   │   │   │   ├── create-article.dto.ts
│   │   │   │   └── update-article.dto.ts
│   │   │   ├── entities/
│   │   │   │   └── article.entity.ts
│   │   │   ├── articles.controller.ts
│   │   │   ├── articles.service.ts
│   │   │   └── articles.module.ts
│   │   │
│   │   ├── categories/
│   │   │   └── ...
│   │   │
│   │   └── comments/
│   │       └── ...
│   │
│   ├── app.module.ts        # Módulo principal
│   └── main.ts              # Entry point
│
├── scripts/
│   ├── seed.ts              # Popular banco com dados
│   └── clear-db.ts          # Limpar banco
│
├── assets/
│   └── db.json              # Dados de seed (11 users, 8 artigos, etc.)
│
└── package.json
```

---

## 🔧 Instalação

### Pré-requisitos

- Node.js 18+
- npm 9+
- Docker e Docker Compose

### 1. Instalar dependências

```bash
cd backend
npm install
```

### 2. Subir o PostgreSQL

```bash
# Subir containers (PostgreSQL + pgAdmin)
docker-compose up -d

# Verificar status
docker-compose ps
```

---

## ⚙️ Configuração

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz de `backend/`:

```bash
DB_HOST=127.0.0.1
DB_PORT=5433
DB_USERNAME=user
DB_PASSWORD=password
DB_NAME=nest_db
PORT=3000
```

**Nota**: O projeto já possui valores padrão em `app.module.ts`, então o `.env` é opcional para desenvolvimento local.

---

## 🚀 Executando

### Modo Desenvolvimento (Hot Reload)

```bash
npm run start:dev
```

**Servidor rodando em:**

- 🌐 API: http://localhost:3000
- 📚 Swagger: http://localhost:3000/api/docs

### Modo Produção

```bash
# Build
npm run build

# Executar
npm run start:prod
```

---

## 📚 Documentação da API

### Swagger UI (Interativo)

Acesse [http://localhost:3000/api/docs](http://localhost:3000/api/docs) para:

- ✅ Ver todos os endpoints documentados
- ✅ Testar requisições diretamente
- ✅ Ver schemas de DTOs e entidades
- ✅ Baixar especificação OpenAPI

### Endpoints Principais

#### 👥 Usuários (`/users`)

```bash
GET    /users            # Listar usuários
GET    /users/:id        # Buscar por ID
POST   /users            # Criar usuário
POST   /users/login      # Login (email + password)
```

#### 📰 Artigos (`/articles`)

```bash
GET    /articles         # Listar (com paginação opcional)
GET    /articles/:slug   # Buscar por slug
POST   /articles         # Criar (gera slug automaticamente)
PATCH  /articles/:id     # Atualizar (requer userId no body)
DELETE /articles/:id     # Deletar (requer userId no query param)
```

#### 🏷️ Categorias (`/categories`)

```bash
GET    /categories       # Listar todas
GET    /categories/:id   # Buscar por ID
POST   /categories       # Criar
```

#### 💬 Comentários (`/comments`)

```bash
GET    /comments?articleId=xxx  # Listar de um artigo (com respostas aninhadas)
POST   /comments                # Criar (suporta parentId para respostas)
DELETE /comments/:id            # Deletar (requer userId no query param)
```

---

## 🌱 Popular o Banco (Seeds)

### Popular com dados de teste

```bash
npm run seed
```

**O que será inserido:**

- ✅ 11 usuários (Fred Marques, Carlos Henrique, etc.)
- ✅ 5 categorias (IA, DevOps, Backend, Frontend, Agronegócio)
- ✅ 8 artigos completos com banners do Unsplash
- ✅ 13 comentários (incluindo respostas aninhadas)

### Limpar o banco

```bash
npm run clear-db
```

---

## 🗄️ Modelagem do Banco

### 📊 Diagrama Visual do Banco

![Database Diagram](assets/diagrama.png)

### Entidades

```typescript
User {
  id: UUID (PK)
  email: string (unique)
  name: string
  password: string
  avatar?: string (URL)
  role: "USER" | "ADMIN"
  createdAt: Date
  updatedAt: Date

  // Relacionamentos
  articles: Article[]
  comments: Comment[]
}

Category {
  id: number (PK, auto-increment)
  name: string (unique)
  createdAt: Date
  updatedAt: Date

  // Relacionamentos
  articles: Article[]
}

Article {
  id: UUID (PK)
  slug: string (unique, gerado automaticamente)
  title: string (max 100)
  excerpt: string (max 300, gerado automaticamente)
  content: text
  banner?: string (URL)
  authorId: UUID (FK → User)
  categoryId: number (FK → Category)
  createdAt: Date
  updatedAt: Date

  // Relacionamentos
  author: User
  category: Category
  comments: Comment[]
}

Comment {
  id: UUID (PK)
  content: text
  articleId: UUID (FK → Article)
  authorId: UUID (FK → User)
  parentId?: UUID (FK → Comment, para respostas)
  createdAt: Date
  updatedAt: Date

  // Relacionamentos
  article: Article
  author: User
  parent?: Comment
  replies: Comment[]
}
```

### Diagrama de Relacionamentos

```
User (1) ──< (N) Article
User (1) ──< (N) Comment
Category (1) ──< (N) Article
Article (1) ──< (N) Comment
Comment (1) ──< (N) Comment (auto-relacionamento)
```

---

## 🔐 Autorização

### Regras Implementadas

1. **Artigos**:
   - ✅ Criar: Qualquer usuário autenticado
   - ✅ Atualizar: Apenas o autor (verificação via `userId` no body)
   - ✅ Deletar: Apenas o autor (verificação via `userId` no query param)

2. **Comentários**:
   - ✅ Criar: Qualquer usuário autenticado
   - ✅ Deletar: Apenas o autor (verificação via `userId` no query param)

3. **Recursos Públicos**:
   - ✅ Listar/visualizar qualquer conteúdo (GET)
   - ✅ Login e registro

### ⚠️ Nota sobre Autenticação

Esta API **não possui JWT** implementado ainda. A autorização é feita via `userId` enviado pelo frontend.

**Em produção, isso NÃO é seguro!** Esta implementação serve apenas para desenvolvimento.

---

## 🎯 Lógicas de Negócio

### 1. Geração Automática de Slugs

**Local**: `articles.service.ts → generateSlug()`

Quando um artigo é criado:

1. Pega o `title`
2. Normaliza para lowercase, remove acentos
3. Substitui espaços por hífens
4. Remove caracteres especiais
5. **Verifica unicidade**: Se já existir, adiciona sufixo incremental

**Exemplo:**

```
"A Revolução da Grão Direto" → "revolucao-grao-direto"
"Meu Artigo" (duplicado)     → "meu-artigo-1"
```

### 2. Geração Automática de Excerpts

**Local**: `articles.service.ts → generateExcerpt()`

Se o `excerpt` não for fornecido:

1. Pega os primeiros 297 caracteres de `content`
2. Remove tags HTML
3. Adiciona "..." no final
4. Garante máximo de 300 caracteres

**Exemplo:**

```typescript
content: 'Este é um artigo muito longo com mais de 300 caracteres...';
excerpt: 'Este é um artigo muito longo com mais de 300 caracteres e...';
```

### 3. Comentários Aninhados

**Local**: `comments.service.ts → findByArticle()`

Retorna comentários em estrutura hierárquica:

```json
{
  "id": "comment-1",
  "content": "Comentário pai",
  "parentId": null,
  "replies": [
    {
      "id": "comment-2",
      "content": "Resposta",
      "parentId": "comment-1",
      "replies": [
        {
          "id": "comment-3",
          "content": "Resposta da resposta",
          "parentId": "comment-2"
        }
      ]
    }
  ]
}
```

---

## 🔄 Workflow de Desenvolvimento

### Fluxo Completo

```bash
# 1. Subir PostgreSQL
docker-compose up -d

# 2. Instalar dependências (primeira vez)
npm install

# 3. Popular banco
npm run seed

# 4. Iniciar servidor
npm run start:dev

# 5. Acessar Swagger
# http://localhost:3000/api/docs

# 6. Testar endpoints
curl http://localhost:3000/articles
```

### Resetar Ambiente

```bash
npm run clear-db && npm run seed && npm run start:dev
```
