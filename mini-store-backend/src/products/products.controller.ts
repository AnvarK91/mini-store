// ДОБАВИЛИ Patch, Delete и Param
import { Controller, Get, Post, Body, Patch, Delete, Param, Query, UseGuards } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../auth/roles.decorator'; 
import { RolesGuard } from '../auth/roles.guard'
@Controller('products')
export class ProductsController {
    constructor(private readonly productsService: ProductsService) { }


    // 1. ЧТЕНИЕ И ФИЛЬТРАЦИЯ (Read)
    @Get()
    async getAllProducts(
        // Вытаскиваем параметры из URL: ?search=...&category=...
        @Query('search') search?: string,
        @Query('category') category?: string,
        @Query('minPrice') minPrice?: string,
        @Query('maxPrice') maxPrice?: string,
    ) {
        // Передаем параметры в наш обновленный метод сервиса
        return await this.productsService.getAllProducts(
            search,
            category,
            minPrice ? Number(minPrice) : undefined,
            maxPrice ? Number(maxPrice) : undefined
        );
    }

    // 2. СОЗДАНИЕ (Create)
    @Post()
    @UseGuards(AuthGuard('jwt'), RolesGuard) // <-- Добавляем оба гварда: для проверки токена и ролей
    @Roles('ADMIN')
    async createProduct(@Body() body: CreateProductDto) {
        return await this.productsService.createProduct(body);
    }

    // 3. ОБНОВЛЕНИЕ (Update / Upsert)
    // ':id' — это динамический параметр. NestJS поймает /products/1 или /products/99
    @Patch(':id')
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('ADMIN')
    async updateProduct(
        @Param('id') id: string,
        @Body() body: CreateProductDto
    ) {
        // Вызываем updateProduct вместо upsertProduct
        return await this.productsService.updateProduct(Number(id), body);
    }

    // 4. УДАЛЕНИЕ (Delete)
    @Delete(':id')
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('ADMIN')
    async deleteProduct(@Param('id') id: string) {
        return await this.productsService.deleteProduct(Number(id));
    }
}