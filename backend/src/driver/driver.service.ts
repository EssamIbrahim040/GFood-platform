import { ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { OrderStatus } from '../common/enums';

@Injectable()
export class DriverService {
  constructor(private prisma: PrismaService) { }

  async getAvailableOrders() {
    return this.prisma.order.findMany({
      where: {
        status: OrderStatus.PREPARING, // Drivers pick up when preparing or ready
        driverId: null,
      },
      include: {
        restaurant: true,
      },
    });
  }

  async acceptOrder(driverId: number, orderId: number) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
    });

    if (!order) throw new ForbiddenException('Order not found');
    if (order.driverId) throw new ForbiddenException('Order already accepted');

    return this.prisma.order.update({
      where: { id: orderId },
      data: {
        driverId: driverId,
        status: OrderStatus.ON_THE_WAY,
      },
    });
  }

  async getMyOrders(driverId: number) {
    return this.prisma.order.findMany({
      where: { driverId, status: { not: OrderStatus.DELIVERED } },
      include: { restaurant: true, customer: true },
    });
  }

  async completeOrder(driverId: number, orderId: number) {
    const order = await this.prisma.order.findFirst({
      where: { id: orderId, driverId },
    });

    if (!order)
      throw new ForbiddenException('Order not found or not assigned to you');

    return this.prisma.order.update({
      where: { id: orderId },
      data: { status: OrderStatus.DELIVERED },
    });
  }
}
