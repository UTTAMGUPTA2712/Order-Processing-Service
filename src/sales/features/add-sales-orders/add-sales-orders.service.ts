import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { OrderRepository } from 'src/sales/infrastructure/repositories/order/order.repository';
import { AddSalesOrderInterface } from './add-sales-orders.interface';
import { ProductRepository } from 'src/sales/infrastructure/repositories/product/product.repository';

@Injectable()
export class AddSalesOrdersHandler {
  constructor(
    @InjectRepository(OrderRepository)
    private readonly repository: OrderRepository,

    @InjectRepository(ProductRepository)
    private readonly productRepository: ProductRepository,
  ) {}

  async handle(payload: AddSalesOrderInterface) {
    let total = 0;
    await Promise.all(
      payload.products_id.map(async (product) => {
        const price = await this.productRepository.getProductPrice(product.id);
        total += product.quantity * price;
      }),
    );

    payload.total_amount = total;
    return await this.repository.addOrder(payload);
  }
}
