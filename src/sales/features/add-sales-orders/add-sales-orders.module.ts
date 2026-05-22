import { Module } from '@nestjs/common';
import { AddSalesOrdersController } from './add-sales-orders.controller';
import { AddSalesOrdersHandler } from './add-sales-orders.service';
import { OrderRepository } from 'src/sales/infrastructure/repositories/order/order.repository';
import { ProductRepository } from 'src/sales/infrastructure/repositories/product/product.repository';

@Module({
  controllers: [AddSalesOrdersController],
  providers: [AddSalesOrdersHandler, OrderRepository, ProductRepository],
})
export class AddSalesOrdersModule {}
