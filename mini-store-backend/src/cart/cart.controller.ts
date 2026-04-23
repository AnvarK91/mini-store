import { Controller, Post, Get, Body, UseGuards, Request, Delete, Param } from '@nestjs/common';
import { CartService } from './cart.service';
import { AuthGuard } from '@nestjs/passport';
import { AddToCartDto } from './dto/add-to-cart.dto'; 

@Controller('cart')
@UseGuards(AuthGuard('jwt'))
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Post()
  async addToCart(
    @Request() req,
    @Body() body: AddToCartDto 
  ) {
    const userId = req.user.userId; 
    return await this.cartService.addToCart(userId, body.productId, body.quantity);
  }

  @Get()
  async getCart(@Request() req) {
    const userId = req.user.userId;
    return await this.cartService.getCart(userId);
  }
  @Delete(':id')
  async removeFromCart(@Request() req, @Param('id') id: string) {
    const userId = req.user.userId; 
    
    return await this.cartService.removeFromCart(userId, Number(id));
  }
}