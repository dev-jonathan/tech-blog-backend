import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    example: 'João Silva',
    description: 'Nome completo do usuário',
  })
  name: string;

  @ApiProperty({
    example: 'joao@example.com',
    description: 'Email único do usuário',
  })
  email: string;

  @ApiProperty({
    example: 'senha123',
    description: 'Senha em texto plano (sem hash nesta fase)',
  })
  password: string;

  @ApiPropertyOptional({
    example: 'https://avatar.com/joao.jpg',
    description: 'URL do avatar',
  })
  avatar?: string;
}
