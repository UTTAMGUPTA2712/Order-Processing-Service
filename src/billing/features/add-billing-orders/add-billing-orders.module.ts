import { Module } from '@nestjs/common';
import { AddBillingOrdersController } from './add-billing-orders.controller';
import { AddBillingOrdersHandler } from './add-billing-orders.service';
import { OrderRepository } from 'src/billing/infrastructure/repositories/order/order.repository';

@Module({
  controllers: [AddBillingOrdersController],
  providers: [AddBillingOrdersHandler, OrderRepository],
})
export class AddBillingOrdersModule {}
