import { Module } from '@nestjs/common';
import { TypeOrmModule } from '../../database/type-orm';
import { InboxMessageRepository } from 'src/sales/infrastructure/repositories/inbox-message/inbox-message.repository';
import { MarkOrderAsBilled } from './mark-order-as-billed';
import { MarkOrderAsBilledHandlerModule } from 'src/sales/features/mark-order-as-billed/mark-order-as-billed.module';

@Module({
  imports: [TypeOrmModule, MarkOrderAsBilledHandlerModule],
  providers: [InboxMessageRepository, MarkOrderAsBilled],
  exports: [MarkOrderAsBilled],
})
export class MarkOrderAsBilledModule {}
