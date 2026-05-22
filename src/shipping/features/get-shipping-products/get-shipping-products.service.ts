import { InjectRepository } from '@nestjs/typeorm';
import { ProductRepository } from 'src/shipping/infrastructure/repositories/product/product.repository';
import { Product } from 'src/shipping/domain/product/product.entity';

export class GetShippingProductsHandler {
  constructor(
    @InjectRepository(ProductRepository)
    private readonly repository: ProductRepository,
  ) {}

  async handle(query): Promise<Product[]> {
    const { page = 1, limit = 50, products_id } = query;

    return await this.repository.getProducts(page, limit, products_id);
  }
}
