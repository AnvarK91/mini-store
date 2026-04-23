import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
@Injectable()
export class ProductsService {
    constructor(private prisma: PrismaService) { }

   
    async getAllProducts(search?: string, category?: string, minPrice?: number, maxPrice?: number) {
        return await this.prisma.product.findMany({
            where: {
                name: search ? { contains: search, mode: 'insensitive' } : undefined,
                category: category ? category : undefined,
                price: {
                    gte: minPrice ? Number(minPrice) : undefined,
                    lte: maxPrice ? Number(maxPrice) : undefined,
                },
            },
        });
    }

    
    async createProduct(data: CreateProductDto) {
        return await this.prisma.product.create({
            data: {
                name: data.name,
                description: data.description,
                price: data.price,
                imageUrl: data.imageUrl,
            },
        });
    }

    
    async updateProduct(id: number, data: CreateProductDto) {
        try {
            return await this.prisma.product.update({
                where: { id: id },
                data: data, 
            });
        } catch (error) {
            throw new NotFoundException(`Невозможно обновить: Товар с ID ${id} не найден.`);
        }
    }

    
    async deleteProduct(id: number) {
        try {
            return await this.prisma.product.delete({
                where: { id: id },
            });
        } catch (error) {
            throw new NotFoundException(`Невозможно удалить: Товар с ID ${id} не найден.`);
        }
    }
}