import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { OrderRepository } from 'src/billing/infrastructure/repositories/order/order.repository';
import { AddBillingOrdersInterface } from './add-billing-orders.interface';

@Injectable()
export class AddBillingOrdersHandler {
  constructor(
    @InjectRepository(OrderRepository)
    private readonly repository: OrderRepository,
  ) {}

  async handle(payload: AddBillingOrdersInterface) {
    return await this.repository.addOrder(payload);
  }
}
