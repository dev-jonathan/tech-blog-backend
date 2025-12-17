import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Query,
  NotFoundException,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';

@ApiTags('comments')
@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post()
  @ApiOperation({
    summary: 'Criar comentário (ou resposta se parentId fornecido)',
  })
  @ApiResponse({ status: 201, description: 'Comentário criado com sucesso' })
  create(@Body() createCommentDto: CreateCommentDto) {
    return this.commentsService.create(createCommentDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Listar comentários de um artigo (com respostas aninhadas)',
  })
  @ApiQuery({
    name: 'articleId',
    required: true,
    type: String,
    description: 'UUID do artigo',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de comentários com relações (author, replies)',
  })
  findByArticle(@Query('articleId') articleId: string) {
    return this.commentsService.findByArticle(articleId);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Deletar comentário (requer userId como query param)',
  })
  @ApiQuery({
    name: 'userId',
    required: true,
    type: String,
    description: 'UUID do usuário autor do comentário',
  })
  @ApiResponse({ status: 200, description: 'Comentário deletado com sucesso' })
  @ApiResponse({
    status: 404,
    description: 'Comentário não encontrado ou sem permissão',
  })
  remove(@Param('id') id: string, @Query('userId') userId: string) {
    if (!userId) {
      throw new NotFoundException(
        'userId é obrigatório como query param para deletar comentário',
      );
    }

    return this.commentsService.remove(id, userId);
  }
}
