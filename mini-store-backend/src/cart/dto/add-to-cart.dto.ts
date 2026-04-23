import { IsNumber, IsInt, Min } from 'class-validator';

export class AddToCartDto {
  @IsNumber({}, { message: 'ID товара должен быть числом' })
  @IsInt({ message: 'ID товара должен быть целым числом' })
  productId!: number;

  @IsNumber({}, { message: 'Количество должно быть числом' })
  @IsInt({ message: 'Количество должно быть целым числом' })
  @Min(1, { message: 'Минимальное количество товара: 1' })
  quantity!: number;
}