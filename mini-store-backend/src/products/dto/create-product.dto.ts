import { IsString, IsNumber, IsOptional, Min, IsUrl } from 'class-validator';

export class CreateProductDto {
  @IsString({ message: 'Название должно быть строкой' })
  name!: string;

  @IsString()
  description!: string;

  @IsNumber({}, { message: 'Цена должна быть числом' })
  @Min(0, { message: 'Цена не может быть отрицательной' }) // Защита от минусовых цен
  price!: number;

  @IsString()
  @IsOptional() // Поле необязательное, но если есть - должно быть строкой
  category?: string;

  @IsUrl({}, { message: 'Должна быть валидная ссылка' })
  @IsOptional()
  imageUrl?: string;
}