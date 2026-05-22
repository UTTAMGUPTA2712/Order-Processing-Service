import { Module } from '@nestjs/common';
import { TypeOrmModule } from '../../database/type-orm';
import { InboxMessageRepository } from 'src/sales/infrastructure/repositories/inbox-message/inbox-message.repository';
import { MarkOrderAsReadyToShip } from './mark-order-as-ready-to-ship';
import { MarkOrderAsReadyToShipHandlerModule } from 'src/sales/features/mark-order-as-ready-to-ship/mark-order-as-ready-to-ship.module';

@Module({
  imports: [TypeOrmModule, MarkOrderAsReadyToShipHandlerModule],
  providers: [InboxMessageRepository, MarkOrderAsReadyToShip],
  exports: [MarkOrderAsReadyToShip],
})
export class MarkOrderAsReadyToShipModule {}
