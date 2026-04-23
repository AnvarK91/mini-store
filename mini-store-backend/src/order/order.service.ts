import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class OrderService {
  constructor(private prisma: PrismaService) {}

  async checkout(userId: number) {
   
    const cartItems = await this.prisma.cartItem.findMany({
      where: { userId: userId },
      include: { product: true },
    });

    if (cartItems.length === 0) {
      throw new BadRequestException('Корзина пуста, нечего оформлять');
    }

    
    let totalPrice = 0;
    for (const item of cartItems) {
      // Цена товара умножается на количество штук в корзине
      totalPrice += item.quantity * item.product.price; 
    }

  
    
    return await this.prisma.$transaction(async (tx) => {
      
      
      const order = await tx.order.create({
        data: {
          userId: userId,
          totalPrice: totalPrice,
      
        },
      });

     
      const orderItemsData = cartItems.map(item => ({
        orderId: order.id,
        productId: item.productId,
        quantity: item.quantity,
        price: item.product.price, // ВАЖНО: Фиксируем цену на момент покупки!
      }));

     
      await tx.orderItem.createMany({
        data: orderItemsData,
      });

     
      await tx.cartItem.deleteMany({
        where: { userId: userId },
      });

      return await tx.order.findUnique({
        where: { id: order.id },
        include: { items: true },
      });
    });
  }
}