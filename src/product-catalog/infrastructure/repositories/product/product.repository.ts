import { Injectable } from '@nestjs/common';
import { Product } from 'src/product-catalog/domain/product/product.entity';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class ProductRepository extends Repository<Product> {
  constructor(dataSource: DataSource) {
    super(Product, dataSource.createEntityManager());
  }

  async getAllProducts(page: number, limit: number) {
    const skip = (page - 1) * limit;

    return this.find({ skip, take: limit });
  }
}
