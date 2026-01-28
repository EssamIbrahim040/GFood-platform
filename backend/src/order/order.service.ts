import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrderStatus } from '../common/enums';

@Injectable()
export class OrderService {
  constructor(private prisma: PrismaService) { }

  async create(userId: number, dto: CreateOrderDto) {
    // 1. Fetch products to calculate total
    const productIds = dto.items.map((item) => item.productId);
    const products = await this.prisma.product.findMany({
      where: {
        id: { in: productIds },
        restaurantId: dto.restaurantId,
      },
    });

    if (products.length !== productIds.length) {
      throw new BadRequestException(
        'Some products not found in this restaurant',
      );
    }

    // 2. Get restaurant for preparation time and delivery
    const restaurant = await this.prisma.restaurant.findUnique({
      where: { id: dto.restaurantId },
    });

    if (!restaurant) {
      throw new BadRequestException('Restaurant not found');
    }

    let totalAmount = 0;
    let maxPreparationTime = 0;
    const orderItemsData = dto.items.map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) throw new BadRequestException('Product invalid');

      const itemTotal = product.price * item.quantity;
      totalAmount += itemTotal;
      
      // Calculate max preparation time
      if (product.preparationTime && product.preparationTime > maxPreparationTime) {
        maxPreparationTime = product.preparationTime;
      }

      return {
        productId: item.productId,
        quantity: item.quantity,
        price: product.price,
      };
    });

    // 3. Mock Delivery Fee and estimate delivery time
    const deliveryFee = 5.0;
    const estimatedDeliveryTime = maxPreparationTime + 30; // preparation + 30 mins delivery

    // 4. Create Order
    return this.prisma.order.create({
      data: {
        customerId: userId,
        restaurantId: dto.restaurantId,
        status: OrderStatus.PENDING,
        totalAmount,
        deliveryFee,
        preparationTime: maxPreparationTime,
        estimatedDeliveryTime,
        customerLocation: dto.customerLocation,
        items: {
          create: orderItemsData,
        },
      },
      include: {
        items: true,
        restaurant: true,
      },
    });
  }

  async confirmOrder(orderId: number) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
    });

    if (!order) {
      throw new BadRequestException('Order not found');
    }

    return this.prisma.order.update({
      where: { id: orderId },
      data: {
        isConfirmed: true,
        confirmedAt: new Date(),
        status: OrderStatus.ACCEPTED,
      },
      include: {
        items: true,
        restaurant: true,
      },
    });
  }

  async findAllByUser(userId: number) {
    return this.prisma.order.findMany({
      where: { customerId: userId },
      include: {
        restaurant: true,
        items: {
          include: {
            product: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(orderId: number) {
    return this.prisma.order.findUnique({
      where: { id: orderId },
      include: {
        restaurant: true,
        items: {
          include: {
            product: true,
          },
        },
        customer: true,
        driver: true,
      },
    });
  }
}
