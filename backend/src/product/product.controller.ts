import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ProductService } from './product.service';
import type { CreateProductDto } from './dto/create-product.dto';
import { JwtGuard } from '../common/guards/jwt.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../auth/decorator/roles.decorator';
import { Role } from '../common/enums';
import type { User } from '@prisma/client';
import { GetUser } from '../auth/decorator/get-user.decorator';

@Controller('products')
export class ProductController {
  constructor(private productService: ProductService) { }

  @UseGuards(JwtGuard, RolesGuard)
  @Roles(Role.RESTAURANT_OWNER)
  @Post()
  create(@GetUser() user: User, @Body() dto: CreateProductDto) {
    return this.productService.create(user.id, dto);
  }

  @Get()
  findAll() {
    return this.productService.findAll();
  }

  @Get('restaurant/:id')
  findByRestaurant(@Param('id', ParseIntPipe) restaurantId: number) {
    return this.productService.findByRestaurant(restaurantId);
  }

  @UseGuards(JwtGuard, RolesGuard)
  @Roles(Role.RESTAURANT_OWNER)
  @Delete(':id')
  delete(
    @GetUser() user: User,
    @Param('id', ParseIntPipe) productId: number,
  ) {
    return this.productService.delete(user.id, productId);
  }

  @UseGuards(JwtGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Patch(':id/price')
  updatePrice(
    @Param('id', ParseIntPipe) productId: number,
    @Body('price') price: number,
  ) {
    return this.productService.updatePrice(productId, price);
  }
}


