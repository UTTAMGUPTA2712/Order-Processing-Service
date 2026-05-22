import { Module } from '@nestjs/common';
import { TypeOrmModule } from '../../database/type-orm';
import { InboxMessageRepository } from 'src/billing/infrastructure/repositories/inbox-message/inbox-message.repository';
import { RefundOrder } from './refund-order';
import { RefundOrderHandlerModule } from 'src/billing/features/refund-order/refund-order.module';

@Module({
  imports: [TypeOrmModule, RefundOrderHandlerModule],
  providers: [InboxMessageRepository, RefundOrder],
  exports: [RefundOrder],
})
export class RefundOrderModule {}
