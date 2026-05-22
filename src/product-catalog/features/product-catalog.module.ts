import { Module } from '@nestjs/common';
import { GetAllProductsModule } from './get-all-products/get-all-products.module';

@Module({
  imports: [GetAllProductsModule],
  controllers: [],
  providers: [],
})
export class ProductsCatalogModule {}
