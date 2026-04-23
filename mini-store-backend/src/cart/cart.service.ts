import { Injectable, NotFoundException, ForbiddenException} from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class CartService {
  constructor(private prisma: PrismaService) {}

  
  async addToCart(userId: number, productId: number, quantity: number) {
   
    const product = await this.prisma.product.findUnique({ where: { id: productId } });
    if (!product) throw new NotFoundException('Товар не найден');

   
    const existingItem = await this.prisma.cartItem.findFirst({
      where: { userId: userId, productId: productId },
    });

    if (existingItem) {
     
      return await this.prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + quantity },
      });
    }


    return await this.prisma.cartItem.create({
      data: {
        userId: userId,
        productId: productId,
        quantity: quantity,
      },
    });
  }

  
  async getCart(userId: number) {
    return await this.prisma.cartItem.findMany({
      where: { userId: userId },
      
      include: { product: true }, 
    });
  }
  
  async removeFromCart(userId: number, cartItemId: number) {
    
    const cartItem = await this.prisma.cartItem.findUnique({
      where: { id: cartItemId },
    });

    if (!cartItem) {
      throw new NotFoundException('Товар в корзине не найден');
    }

    // БЕЗОПАСНОСТЬ: Проверяем, принадлежит ли эта запись текущему пользователю
    if (cartItem.userId !== userId) {
      throw new ForbiddenException('Вы не можете удалить чужой товар');
    }

    return await this.prisma.cartItem.delete({
      where: { id: cartItemId },
    });
  }
}