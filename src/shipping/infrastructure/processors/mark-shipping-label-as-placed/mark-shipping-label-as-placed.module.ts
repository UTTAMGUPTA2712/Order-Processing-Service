import { Module } from '@nestjs/common';
import { InboxMessageRepository } from 'src/shipping/infrastructure/repositories/inbox-message/inbox-message.repository';
import { MarkShippingLabelAsPlaced } from './mark-shipping-label-as-placed';
import { TypeOrmModule } from '../../database/type-orm';
import { CreateShippingLabelHandler } from 'src/shipping/features/create-shipping-label/create-shipping-label';
import { ProductRepository } from '../../repositories/product/product.repository';
import { OrderRepository } from '../../repositories/order/order.repository';
import { MarkShippingLabelAsPlacedHandlerModule } from 'src/shipping/features/mark-shipping-label-as-placed/mark-shipping-label-as-placed.module';
import { OutboxMessageRepository } from '../../repositories/outbox-message/outbox-message.repository';

@Module({
  imports: [TypeOrmModule, MarkShippingLabelAsPlacedHandlerModule],
  providers: [
    InboxMessageRepository,
    OrderRepository,
    ProductRepository,
    OutboxMessageRepository,
    MarkShippingLabelAsPlaced,
    CreateShippingLabelHandler,
  ],
  exports: [MarkShippingLabelAsPlaced],
})
export class MarkShippingLabelAsPlacedModule {}
