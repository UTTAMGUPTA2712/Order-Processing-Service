import { Module } from '@nestjs/common';
import { GetAllProductsController } from './get-all-products.controller';
import { GetAllProductsHandler } from './get-all-products.service';
import { ProductRepository } from 'src/product-catalog/infrastructure/repositories/product/product.repository';

@Module({
  controllers: [GetAllProductsController],
  providers: [GetAllProductsHandler, ProductRepository],
})
export class GetAllProductsModule {}
