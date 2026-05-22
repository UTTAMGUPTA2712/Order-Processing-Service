import { Module } from '@nestjs/common';
import { GetShippingProductsController } from './get-shipping-products.controller';
import { GetShippingProductsHandler } from './get-shipping-products.service';
import { ProductRepository } from 'src/shipping/infrastructure/repositories/product/product.repository';

@Module({
  controllers: [GetShippingProductsController],
  providers: [GetShippingProductsHandler, ProductRepository],
})
export class GetShippingProductsModule {}
