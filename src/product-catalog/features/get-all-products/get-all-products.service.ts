import { Injectable } from '@nestjs/common';
import { ProductInterface } from './get-all-products.interface';
import { InjectRepository } from '@nestjs/typeorm';
import { ProductRepository } from 'src/product-catalog/infrastructure/repositories/product/product.repository';

@Injectable()
export class GetAllProductsHandler {
  constructor(
    @InjectRepository(ProductRepository)
    private readonly repository: ProductRepository,
  ) {}

  async handle(query): Promise<ProductInterface[]> {
    const { page = 1, limit = 50 } = query;

    return await this.repository.getAllProducts(page, limit);
  }
}
