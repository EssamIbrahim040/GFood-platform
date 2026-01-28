import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';

@Injectable()
export class RestaurantService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateRestaurantDto) {
    return this.prisma.restaurant.create({
      data: {
        ownerId: userId,
        ...dto,
      },
    });
  }

  async findAll() {
    return this.prisma.restaurant.findMany({
      include: {
        products: true,
      },
    });
  }

  async findOne(id: number) {
    return this.prisma.restaurant.findUnique({
      where: { id },
      include: {
        products: true,
      },
    });
  }
}
