import { Injectable } from '@nestjs/common';
import { Order } from 'src/sales/domain/order/order.entity';
import { AddSalesOrderInterface } from 'src/sales/features/add-sales-orders/add-sales-orders.interface';
import { DataSource, EntityManager, Repository } from 'typeorm';

@Injectable()
export class OrderRepository extends Repository<Order> {
  constructor(dataSource: DataSource) {
    super(Order, dataSource.createEntityManager());
  }

  async addOrder(payload: AddSalesOrderInterface) {
    return await this.save(payload);
  }

  async findOneOrder(order_id: string) {
    return this.findOne({ where: { order_id } });
  }

  async getOrders(page: number, limit: number) {
    const skip = (page - 1) * limit;

    return this.find({ skip, take: limit });
  }

  async updateOrder(
    order_id: string,
    payload: Order,
    transaction?: EntityManager,
  ) {
    if (transaction) {
      return transaction.update(Order, { order_id }, payload);
    }
    return this.update(
      {
        order_id,
      },
      payload,
    );
  }
}
