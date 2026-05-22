import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { OrderRepository } from 'src/shipping/infrastructure/repositories/order/order.repository';
import { AddShippingOrdersInterface } from './add-shipping-orders.interface';

@Injectable()
export class AddShippingOrdersHandler {
  constructor(
    @InjectRepository(OrderRepository)
    private readonly repository: OrderRepository,
  ) {}

  async handle(payload: AddShippingOrdersInterface) {
    return await this.repository.addOrder(payload);
  }
}
