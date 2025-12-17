import { ApiPropertyOptional } from '@nestjs/swagger';
import { CreateArticleDto } from './create-article.dto';

export class UpdateArticleDto implements Partial<CreateArticleDto> {
  @ApiPropertyOptional({
    example: 'Novo título',
    description: 'Título do artigo',
  })
  title?: string;

  @ApiPropertyOptional({
    example: 'Novo conteúdo...',
    description: 'Conteúdo do artigo',
  })
  content?: string;

  @ApiPropertyOptional({ example: 2, description: 'ID da categoria' })
  categoryId?: number;

  @ApiPropertyOptional({
    example: 'https://example.com/new-banner.jpg',
    description: 'URL do banner',
  })
  banner?: string;

  @ApiPropertyOptional({
    example: 'Novo excerpt...',
    description: 'Excerpt do artigo',
  })
  excerpt?: string;
}
