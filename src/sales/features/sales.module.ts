import { Module } from '@nestjs/common';
import { GetSalesProductModule } from './get-sales-products/get-sales-products.module';
import { AddSalesOrdersModule } from './add-sales-orders/add-sales-orders.module';
import { GetSalesOrderModule } from './get-sales-orders/get-sales-orders.module';
import { PlaceSalesOrderModule } from './place-sales-order/place-sales-order.module';

@Module({
  imports: [
    GetSalesProductModule,
    AddSalesOrdersModule,
    GetSalesOrderModule,
    PlaceSalesOrderModule,
  ],
  controllers: [],
  providers: [],
})
export class SalesModule {}
