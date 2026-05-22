import { Module } from '@nestjs/common';
import { GetSalesProductsController } from './get-sales-products.controller';
import { GetSalesProductsHandler } from './get-sales-products.service';
import { ProductRepository } from 'src/sales/infrastructure/repositories/product/product.repository';

@Module({
  controllers: [GetSalesProductsController],
  providers: [GetSalesProductsHandler, ProductRepository],
})
export class GetSalesProductModule {}
