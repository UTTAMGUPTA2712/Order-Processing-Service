import { Injectable } from '@nestjs/common';
import { Product } from 'src/sales/domain/product/product.entity';
import { DataSource, In, Repository } from 'typeorm';

@Injectable()
export class ProductRepository extends Repository<Product> {
  constructor(dataSource: DataSource) {
    super(Product, dataSource.createEntityManager());
  }

  async getProducts(page: number, limit: number, products_id: string[]) {
    const skip = (page - 1) * limit;

    const whereCondition =
      products_id && products_id.length > 0
        ? { product_id: In(products_id) }
        : {};

    return await this.find({
      where: whereCondition,
      skip,
      take: limit,
    });
  }
  async getProductPrice(product_id: string): Promise<number> {
    const product = await this.findOne({ where: { product_id } });
    return product.price;
  }
}
