import { Module } from '@nestjs/common';
import { TypeOrmModule } from '../../database/type-orm';
import { InboxMessageRepository } from 'src/sales/infrastructure/repositories/inbox-message/inbox-message.repository';
import { MarkOrderPaymentFailed } from './mark-order-payment-failed';
import { MarkOrderAsPaymentFailedHandlerModule } from 'src/sales/features/mark-order-as-payment-failed/mark-order-as-payment-failed.module';

@Module({
  imports: [TypeOrmModule, MarkOrderAsPaymentFailedHandlerModule],
  providers: [InboxMessageRepository, MarkOrderPaymentFailed],
  exports: [MarkOrderPaymentFailed],
})
export class MarkOrderPaymentFailedModule {}
