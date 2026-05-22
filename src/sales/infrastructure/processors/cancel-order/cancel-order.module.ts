import { Module } from '@nestjs/common';
import { TypeOrmModule } from '../../database/type-orm';
import { InboxMessageRepository } from 'src/sales/infrastructure/repositories/inbox-message/inbox-message.repository';
import { CancelOrder } from './cancel-order';
import { MarkOrderAsCancelledHandlerModule } from 'src/sales/features/mark-order-as-cancelled/mark-order-as-cancelled.module';

@Module({
  imports: [TypeOrmModule, MarkOrderAsCancelledHandlerModule],
  providers: [InboxMessageRepository, CancelOrder],
  exports: [CancelOrder],
})
export class CancelOrderModule {}
