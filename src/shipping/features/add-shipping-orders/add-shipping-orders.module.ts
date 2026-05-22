import { Module } from '@nestjs/common';
import { AddShippingOrdersController } from './add-shipping-orders.controller';
import { AddShippingOrdersHandler } from './add-shipping-orders.service';
import { OrderRepository } from 'src/shipping/infrastructure/repositories/order/order.repository';

@Module({
  controllers: [AddShippingOrdersController],
  providers: [AddShippingOrdersHandler, OrderRepository],
})
export class AddShippingOrdersModule {}
