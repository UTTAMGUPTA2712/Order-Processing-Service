import { Injectable } from '@nestjs/common';
import { Order } from 'src/billing/domain/order/order.entity';
import { AddBillingOrdersInterface } from 'src/billing/features/add-billing-orders/add-billing-orders.interface';
import { DataSource, EntityManager, Repository } from 'typeorm';

@Injectable()
export class OrderRepository extends Repository<Order> {
  constructor(dataSource: DataSource) {
    super(Order, dataSource.createEntityManager());
  }

  async findOneOrder(order_id: string, transaction?: EntityManager) {
    if (transaction) {
      return transaction.findOne(Order, { where: { order_id } });
    }
    return this.findOne({ where: { order_id } });
  }

  async addOrder(payload: AddBillingOrdersInterface) {
    return this.save(payload);
  }
}
