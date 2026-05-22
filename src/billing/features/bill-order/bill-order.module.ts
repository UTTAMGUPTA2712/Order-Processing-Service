import { Module } from '@nestjs/common';
import { InboxMessageRepository } from 'src/billing/infrastructure/repositories/inbox-message/inbox-message.repository';
import { TypeOrmModule } from 'src/billing/infrastructure/database/type-orm';
import { BillOrderHandler } from './bill-order';
import { OutboxMessageRepository } from 'src/billing/infrastructure/repositories/outbox-message/outbox-message.repository';
import { BillingAccountRepository } from 'src/billing/infrastructure/repositories/billing-account/billing-account.repository';
import { OrderRepository } from 'src/billing/infrastructure/repositories/order/order.repository';
import { TransactionRepository } from 'src/billing/infrastructure/repositories/transaction/transaction.repository';

@Module({
  imports: [TypeOrmModule],
  providers: [
    InboxMessageRepository,
    BillOrderHandler,
    OrderRepository,
    BillingAccountRepository,
    OutboxMessageRepository,
    TransactionRepository,
  ],
  exports: [BillOrderHandler],
})
export class BillOrderHandlerModule {}
