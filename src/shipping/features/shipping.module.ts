import { Module } from '@nestjs/common';
import { GetShippingProductsModule } from './get-shipping-products/get-shipping-products.module';
import { AddShippingOrdersModule } from './add-shipping-orders/add-shipping-orders.module';

@Module({
  imports: [GetShippingProductsModule, AddShippingOrdersModule],
  controllers: [],
  providers: [],
})
export class ShippingModule {}
