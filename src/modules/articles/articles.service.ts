import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Article } from './entities/article.entity';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';

@Injectable()
export class ArticlesService {
  constructor(
    @InjectRepository(Article)
    private readonly articleRepository: Repository<Article>,
  ) {}

  /**
   * Gera slug único baseado no título
   */
  private async generateUniqueSlug(title: string): Promise<string> {
    // 1. Converter para minúsculas
    let slug = title.toLowerCase();

    // 2. Remover acentos
    slug = slug.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    // 3. Remover caracteres especiais e substituir espaços por hifens
    slug = slug
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');

    // 4. Verificar unicidade
    const existingArticle = await this.articleRepository.findOne({
      where: { slug },
    });

    if (existingArticle) {
      // Adicionar timestamp para garantir unicidade
      const timestamp = Date.now();
      slug = `${slug}-${timestamp}`;
    }

    return slug;
  }

  /**
   * Gera excerpt automático (máximo 297 caracteres + ...)
   */
  private generateExcerpt(content: string): string {
    const maxLength = 297; // Deixar espaço para "..."
    if (content.length <= maxLength) {
      return content;
    }
    return content.substring(0, maxLength) + '...';
  }

  async create(createArticleDto: CreateArticleDto): Promise<Article> {
    // Gerar slug único
    const slug = await this.generateUniqueSlug(createArticleDto.title);

    // Gerar excerpt se não fornecido
    const excerpt = createArticleDto.excerpt
      ? createArticleDto.excerpt
      : this.generateExcerpt(createArticleDto.content);

    const article = this.articleRepository.create({
      ...createArticleDto,
      slug,
      excerpt,
    });

    return await this.articleRepository.save(article);
  }

  async findAll(page: number = 1, limit: number = 10): Promise<Article[]> {
    const skip = (page - 1) * limit;

    return await this.articleRepository.find({
      relations: ['author', 'category'],
      order: { createdAt: 'DESC' },
      skip,
      take: limit,
    });
  }

  async findBySlug(slug: string): Promise<Article> {
    const article = await this.articleRepository.findOne({
      where: { slug },
      relations: ['author', 'category', 'comments', 'comments.author'],
    });

    if (!article) {
      throw new NotFoundException('Artigo não encontrado');
    }

    return article;
  }

  async update(
    id: string,
    updateArticleDto: UpdateArticleDto,
    userId: string,
  ): Promise<Article> {
    const article = await this.articleRepository.findOne({ where: { id } });

    if (!article) {
      throw new NotFoundException('Artigo não encontrado');
    }

    // Verificar se o usuário é o autor do artigo
    if (article.authorId !== userId) {
      throw new NotFoundException(
        'Você não tem permissão para editar este artigo',
      );
    }

    // Se mudou o conteúdo e não forneceu excerpt, regenerar
    if (updateArticleDto.content && !updateArticleDto.excerpt) {
      updateArticleDto.excerpt = this.generateExcerpt(updateArticleDto.content);
    }

    Object.assign(article, updateArticleDto);
    return await this.articleRepository.save(article);
  }

  async remove(id: string, userId: string): Promise<void> {
    const article = await this.articleRepository.findOne({ where: { id } });

    if (!article) {
      throw new NotFoundException('Artigo não encontrado');
    }

    // Verificar se o usuário é o autor do artigo
    if (article.authorId !== userId) {
      throw new NotFoundException(
        'Você não tem permissão para deletar este artigo',
      );
    }

    await this.articleRepository.delete(id);
  }
}
