import { Module } from '@nestjs/common';
import { MarkOrderAsCancelledHandler } from './mark-order-as-cancelled';
import { OrderRepository } from 'src/sales/infrastructure/repositories/order/order.repository';

@Module({
  providers: [MarkOrderAsCancelledHandler, OrderRepository],
  exports: [MarkOrderAsCancelledHandler],
})
export class MarkOrderAsCancelledHandlerModule {}
