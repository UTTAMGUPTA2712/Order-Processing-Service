import { Module } from '@nestjs/common';
import { MarkShippingLabelAsBilledHandler } from './mark-shipping-label-as-billed';
import { OrderRepository } from 'src/shipping/infrastructure/repositories/order/order.repository';

@Module({
  providers: [MarkShippingLabelAsBilledHandler, OrderRepository],
  exports: [MarkShippingLabelAsBilledHandler],
})
export class MarkShippingLabelAsBilledHandlerModule {}
