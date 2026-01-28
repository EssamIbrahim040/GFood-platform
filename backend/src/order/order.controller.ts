import { Body, Controller, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { OrderService } from './order.service';
import type { CreateOrderDto } from './dto/create-order.dto';
import { JwtGuard } from '../common/guards/jwt.guard';
import { GetUser } from '../auth/decorator/get-user.decorator';
import type { User } from '@prisma/client';

@UseGuards(JwtGuard)
@Controller('orders')
export class OrderController {
  constructor(private orderService: OrderService) {}

  @Post()
  create(@GetUser() user: User, @Body() dto: CreateOrderDto) {
    return this.orderService.create(user.id, dto);
  }

  @Get()
  findAll(@GetUser() user: User) {
    return this.orderService.findAllByUser(user.id);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) orderId: number) {
    return this.orderService.findById(orderId);
  }

  @Post(':id/confirm')
  confirm(@Param('id', ParseIntPipe) orderId: number) {
    return this.orderService.confirmOrder(orderId);
  }
}
