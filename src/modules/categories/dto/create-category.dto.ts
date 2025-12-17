import { ApiProperty } from '@nestjs/swagger';

export class CreateCategoryDto {
  @ApiProperty({
    example: 'Tecnologia',
    description: 'Nome único da categoria',
  })
  name: string;
}
