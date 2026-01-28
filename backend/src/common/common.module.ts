import { Global, Module } from '@nestjs/common';
import { DeliveryService } from './delivery/delivery.service';

@Global()
@Module({
  providers: [DeliveryService],
  exports: [DeliveryService],
})
export class CommonModule {}
