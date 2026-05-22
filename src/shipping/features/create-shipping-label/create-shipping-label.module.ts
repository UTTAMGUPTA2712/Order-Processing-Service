import { Module } from '@nestjs/common';
import { OrderRepository } from 'src/shipping/infrastructure/repositories/order/order.repository';
import { CreateShippingLabelHandler } from './create-shipping-label';
import { OutboxMessageRepository } from 'src/shipping/infrastructure/repositories/outbox-message/outbox-message.repository';

@Module({
  providers: [
    CreateShippingLabelHandler,
    OrderRepository,
    OutboxMessageRepository,
  ],
  exports: [CreateShippingLabelHandler],
})
export class MarkShippingLabelAsBilledModule {}
