import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  NotFoundException,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { ArticlesService } from './articles.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';

@ApiTags('articles')
@Controller('articles')
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  @Post()
  @ApiOperation({
    summary: 'Criar novo artigo (slug e excerpt gerados automaticamente)',
  })
  @ApiResponse({ status: 201, description: 'Artigo criado com sucesso' })
  create(@Body() createArticleDto: CreateArticleDto) {
    return this.articlesService.create(createArticleDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os artigos com paginação' })
  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    description: 'Número da página (default: 1)',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Itens por página (default: 10)',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de artigos com relações (author, category)',
  })
  findAll(@Query('page') page?: string, @Query('limit') limit?: string) {
    const pageNum = page ? parseInt(page, 10) : 1;
    const limitNum = limit ? parseInt(limit, 10) : 10;
    return this.articlesService.findAll(pageNum, limitNum);
  }

  @Get(':slug')
  @ApiOperation({
    summary:
      'Buscar artigo por slug (com relações: author, category, comments)',
  })
  @ApiResponse({ status: 200, description: 'Artigo encontrado' })
  @ApiResponse({ status: 404, description: 'Artigo não encontrado' })
  findOne(@Param('slug') slug: string) {
    return this.articlesService.findBySlug(slug);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar artigo (requer userId no body)' })
  @ApiResponse({ status: 200, description: 'Artigo atualizado com sucesso' })
  @ApiResponse({
    status: 404,
    description: 'Artigo não encontrado ou sem permissão',
  })
  update(@Param('id') id: string, @Body() updateArticleDto: UpdateArticleDto) {
    const { userId, ...articleData } = updateArticleDto as any;

    if (!userId) {
      throw new NotFoundException(
        'userId é obrigatório no body para atualizar artigo',
      );
    }

    return this.articlesService.update(id, articleData, userId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Deletar artigo (requer userId como query param)' })
  @ApiResponse({ status: 200, description: 'Artigo deletado com sucesso' })
  @ApiResponse({
    status: 404,
    description: 'Artigo não encontrado ou sem permissão',
  })
  remove(@Param('id') id: string, @Query('userId') userId: string) {
    if (!userId) {
      throw new NotFoundException(
        'userId é obrigatório como query param para deletar artigo',
      );
    }

    return this.articlesService.remove(id, userId);
  }
}
