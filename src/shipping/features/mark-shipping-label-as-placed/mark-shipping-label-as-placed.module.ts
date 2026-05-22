import { Module } from '@nestjs/common';
import { OrderRepository } from 'src/shipping/infrastructure/repositories/order/order.repository';
import { MarkShippingLabelAsPlacedHandler } from './mark-shipping-label-as-placed';

@Module({
  providers: [MarkShippingLabelAsPlacedHandler, OrderRepository],
  exports: [MarkShippingLabelAsPlacedHandler],
})
export class MarkShippingLabelAsPlacedHandlerModule {}
