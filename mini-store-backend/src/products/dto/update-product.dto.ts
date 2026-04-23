import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-product.dto';

// PartialType делает все поля из CreateProductDto необязательными
export class UpdateProductDto extends PartialType(CreateProductDto) {}