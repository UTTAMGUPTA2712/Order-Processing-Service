import { Injectable } from '@nestjs/common';
import { Order } from 'src/shipping/domain/order/order.entity';
import { AddShippingOrdersInterface } from 'src/shipping/features/add-shipping-orders/add-shipping-orders.interface';
import { DataSource, EntityManager, Repository } from 'typeorm';

@Injectable()
export class OrderRepository extends Repository<Order> {
  constructor(dataSource: DataSource) {
    super(Order, dataSource.createEntityManager());
  }

  async addOrder(payload: AddShippingOrdersInterface) {
    return await this.save(payload);
  }

  async findOneOrder(order_id: string, transaction?: EntityManager) {
    if (transaction) return transaction.findOne(Order, { where: { order_id } });
    return this.findOne({ where: { order_id } });
  }

  async updateOrder(
    order_id: string,
    payload: Order,
    transaction?: EntityManager,
  ) {
    if (transaction) {
      return transaction.update(
        Order,
        {
          order_id,
        },
        payload,
      );
    }
    return this.update(
      {
        order_id,
      },
      payload,
    );
  }
}
