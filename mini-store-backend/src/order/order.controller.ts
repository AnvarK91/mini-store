import { Controller, Post, UseGuards, Request } from '@nestjs/common';
import { OrderService } from './order.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('order')
@UseGuards(AuthGuard('jwt')) 
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post('checkout') // POST /order/checkout
  async checkout(@Request() req) {
    const userId = req.user.userId;
    return await this.orderService.checkout(userId);
  }
}