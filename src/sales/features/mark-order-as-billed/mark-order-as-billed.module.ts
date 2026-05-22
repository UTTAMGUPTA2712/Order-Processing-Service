import { Module } from '@nestjs/common';
import { MarkOrderAsBilledHandler } from './mark-order-as-billed';
import { OrderRepository } from 'src/sales/infrastructure/repositories/order/order.repository';

@Module({
  providers: [MarkOrderAsBilledHandler, OrderRepository],
  exports: [MarkOrderAsBilledHandler],
})
export class MarkOrderAsBilledHandlerModule {}
