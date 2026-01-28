import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { DriverService } from './driver.service';
import { JwtGuard } from '../common/guards/jwt.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../auth/decorator/roles.decorator';
import { Role } from '../common/enums';
import type { User } from '@prisma/client';
import { GetUser } from '../auth/decorator/get-user.decorator';

@UseGuards(JwtGuard, RolesGuard)
@Roles(Role.DRIVER)
@Controller('driver')
export class DriverController {
  constructor(private driverService: DriverService) { }

  @Get('available')
  getAvailable() {
    return this.driverService.getAvailableOrders();
  }

  @Get('my-orders')
  getMyOrders(@GetUser() user: User) {
    return this.driverService.getMyOrders(user.id);
  }

  @Patch(':id/accept')
  acceptOrder(
    @GetUser() user: User,
    @Param('id', ParseIntPipe) orderId: number,
  ) {
    return this.driverService.acceptOrder(user.id, orderId);
  }

  @Patch(':id/complete')
  completeOrder(
    @GetUser() user: User,
    @Param('id', ParseIntPipe) orderId: number,
  ) {
    return this.driverService.completeOrder(user.id, orderId);
  }
}
