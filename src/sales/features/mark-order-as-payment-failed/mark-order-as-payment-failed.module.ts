import { Module } from '@nestjs/common';
import { MarkOrderAsPaymentFailedHandler } from './mark-order-as-payment-failed';
import { OrderRepository } from 'src/sales/infrastructure/repositories/order/order.repository';

@Module({
  providers: [MarkOrderAsPaymentFailedHandler, OrderRepository],
  exports: [MarkOrderAsPaymentFailedHandler],
})
export class MarkOrderAsPaymentFailedHandlerModule {}
