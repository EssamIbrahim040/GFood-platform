import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { RestaurantService } from './restaurant.service';
import type { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { JwtGuard } from '../common/guards/jwt.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../auth/decorator/roles.decorator';
import { Role } from '../common/enums';
import type { User } from '@prisma/client';
import { GetUser } from '../auth/decorator/get-user.decorator';

@Controller('restaurants')
export class RestaurantController {
  constructor(private restaurantService: RestaurantService) { }

  @UseGuards(JwtGuard, RolesGuard)
  @Roles(Role.RESTAURANT_OWNER)
  @Post()
  create(@GetUser() user: User, @Body() dto: CreateRestaurantDto) {
    return this.restaurantService.create(user.id, dto);
  }

  @Get()
  findAll() {
    return this.restaurantService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.restaurantService.findOne(id);
  }
}
