import { InjectRepository } from '@nestjs/typeorm';
import {
  GetSalesProductsInterface,
  SalesProduct,
} from './get-sales-products.interface';
import { ProductRepository } from 'src/sales/infrastructure/repositories/product/product.repository';

export class GetSalesProductsHandler {
  constructor(
    @InjectRepository(ProductRepository)
    private readonly repository: ProductRepository,
  ) {}

  async handle(query: GetSalesProductsInterface): Promise<SalesProduct[]> {
    const { page = 1, limit = 50, products_id } = query;

    return await this.repository.getProducts(page, limit, products_id);
  }
}
