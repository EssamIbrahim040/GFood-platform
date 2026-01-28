import { ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class ProductService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateProductDto) {
    // Verify user owns the restaurant
    const restaurant = await this.prisma.restaurant.findUnique({
      where: { id: dto.restaurantId },
    });

    if (!restaurant || restaurant.ownerId !== userId) {
      throw new ForbiddenException('Access to resources denied');
    }

    return this.prisma.product.create({
      data: {
        ...dto,
      },
    });
  }

  async findByRestaurant(restaurantId: number) {
    return this.prisma.product.findMany({
      where: {
        restaurantId,
      },
      include: {
        restaurant: true,
      },
    });
  }

  async findAll() {
    return this.prisma.product.findMany({
      include: {
        restaurant: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async delete(userId: number, productId: number) {
    // Get product with restaurant info
    const product = await this.prisma.product.findUnique({
      where: { id: productId },
      include: { restaurant: true },
    });

    if (!product) {
      throw new ForbiddenException('Product not found');
    }

    // Verify user owns the restaurant
    if (product.restaurant.ownerId !== userId) {
      throw new ForbiddenException('Access to resources denied');
    }

    return this.prisma.product.delete({
      where: { id: productId },
    });
  }

  async updatePrice(productId: number, newPrice: number) {
    return this.prisma.product.update({
      where: { id: productId },
      data: { price: newPrice },
      include: { restaurant: true },
    });
  }
}
