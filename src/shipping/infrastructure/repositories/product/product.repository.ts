import { Injectable } from '@nestjs/common';
import { Product } from 'src/shipping/domain/product/product.entity';
import { DataSource, EntityManager, In, Repository } from 'typeorm';

@Injectable()
export class ProductRepository extends Repository<Product> {
  constructor(dataSource: DataSource) {
    super(Product, dataSource.createEntityManager());
  }

  async getProducts(
    page: number,
    limit: number,
    products_id: string[],
    transaction?: EntityManager,
  ) {
    const skip = (page - 1) * limit;

    const whereCondition =
      products_id && products_id.length > 0
        ? { product_id: In(products_id) }
        : {};
    if (transaction) {
      return await transaction.find(Product, {
        where: whereCondition,
        skip,
        take: limit,
      });
    }
    return await this.find({
      where: whereCondition,
      skip,
      take: limit,
    });
  }

  async updateProduct(
    product_id: string,
    payload: Product,
    transaction: EntityManager,
  ) {
    if (transaction) {
      return transaction.update(
        Product,
        {
          product_id,
        },
        payload,
      );
    }
    return this.update(
      {
        product_id,
      },
      payload,
    );
  }
  async updateProducts(products, transaction: EntityManager) {
    if (transaction) {
      return transaction.save(Product, products);
    }
    return this.save(products);
  }
}
