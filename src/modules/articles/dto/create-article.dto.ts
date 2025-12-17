import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateArticleDto {
  @ApiProperty({
    example: 'Introdução ao NestJS',
    description: 'Título do artigo (usado para gerar slug)',
  })
  title: string;

  @ApiProperty({
    example: 'NestJS é um framework...',
    description: 'Conteúdo completo do artigo',
  })
  content: string;

  @ApiProperty({ example: 1, description: 'ID da categoria' })
  categoryId: number;

  @ApiProperty({
    example: '700c93ae-feab-43a1-b4ce-5c0dcd7fbb83',
    description: 'UUID do autor',
  })
  authorId: string;

  @ApiPropertyOptional({
    example: 'https://example.com/banner.jpg',
    description: 'URL da imagem de banner',
  })
  banner?: string;

  @ApiPropertyOptional({
    example: 'Resumo do artigo...',
    description:
      'Excerpt manual (se vazio, gera automaticamente dos primeiros 297 chars)',
  })
  excerpt?: string;
}
