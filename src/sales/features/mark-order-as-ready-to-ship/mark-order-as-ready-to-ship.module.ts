import { Module } from '@nestjs/common';
import { MarkOrderAsReadyToShipHandler } from './mark-order-as-ready-to-ship';
import { OrderRepository } from 'src/sales/infrastructure/repositories/order/order.repository';

@Module({
  providers: [MarkOrderAsReadyToShipHandler, OrderRepository],
  exports: [MarkOrderAsReadyToShipHandler],
})
export class MarkOrderAsReadyToShipHandlerModule {}
