import { Module } from '@nestjs/common';
import { TypeOrmModule } from '../../database/type-orm';
import { InboxMessageRepository } from 'src/billing/infrastructure/repositories/inbox-message/inbox-message.repository';
import { BillOrder } from './bill-order';
import { BillOrderHandlerModule } from 'src/billing/features/bill-order/bill-order.module';

@Module({
  imports: [TypeOrmModule, BillOrderHandlerModule],
  providers: [InboxMessageRepository, BillOrder],
  exports: [BillOrder],
})
export class BillOrderModule {}
