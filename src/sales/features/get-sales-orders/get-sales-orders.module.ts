import { Module } from '@nestjs/common';
import { GetSalesOrdersController } from './get-sales-orders.controller';
import { GetSalesOrdersHandler } from './get-sales-orders.service';
import { OrderRepository } from 'src/sales/infrastructure/repositories/order/order.repository';

@Module({
  controllers: [GetSalesOrdersController],
  providers: [GetSalesOrdersHandler, OrderRepository],
})
export class GetSalesOrderModule {}
