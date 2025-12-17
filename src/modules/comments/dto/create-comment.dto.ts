import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCommentDto {
  @ApiProperty({
    example: 'Excelente artigo!',
    description: 'Conteúdo do comentário',
  })
  content: string;

  @ApiProperty({
    example: '6620a7bc-b100-4f25-bc06-ea7778dafa92',
    description: 'UUID do artigo',
  })
  articleId: string;

  @ApiProperty({
    example: '700c93ae-feab-43a1-b4ce-5c0dcd7fbb83',
    description: 'UUID do autor do comentário',
  })
  authorId: string;

  @ApiPropertyOptional({
    example: '9fa41b2e-bc05-44ea-bc9c-372b4580a04e',
    description: 'UUID do comentário pai (para respostas aninhadas)',
  })
  parentId?: string;
}
