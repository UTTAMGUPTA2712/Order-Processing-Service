import { Module } from '@nestjs/common';
import { InboxMessageRepository } from 'src/shipping/infrastructure/repositories/inbox-message/inbox-message.repository';
import { MarkShippingLabelAsBilled } from './mark-shipping-label-as-billed';
import { TypeOrmModule } from '../../database/type-orm';
import { MarkShippingLabelAsBilledHandlerModule } from 'src/shipping/features/mark-shipping-label-as-billed/mark-shipping-label-as-billed.module';
import { CreateShippingLabelHandler } from 'src/shipping/features/create-shipping-label/create-shipping-label';
import { OrderRepository } from '../../repositories/order/order.repository';
import { ProductRepository } from '../../repositories/product/product.repository';
import { OutboxMessageRepository } from '../../repositories/outbox-message/outbox-message.repository';

@Module({
  imports: [TypeOrmModule, MarkShippingLabelAsBilledHandlerModule],
  providers: [
    InboxMessageRepository,
    OrderRepository,
    ProductRepository,
    OutboxMessageRepository,
    MarkShippingLabelAsBilled,
    CreateShippingLabelHandler,
  ],
  exports: [MarkShippingLabelAsBilled],
})
export class MarkShippingLabelAsBilledModule {}
