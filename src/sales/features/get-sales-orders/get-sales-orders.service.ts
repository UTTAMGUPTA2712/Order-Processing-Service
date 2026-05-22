import { Injectable } from '@nestjs/common';
import { GetSalesOrdersDto } from './get-sales-orders.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Order } from 'src/sales/domain/order/order.entity';
import { OrderRepository } from 'src/sales/infrastructure/repositories/order/order.repository';

@Injectable()
export class GetSalesOrdersHandler {
  constructor(
    @InjectRepository(OrderRepository)
    private readonly repository: OrderRepository,
  ) {}

  async handle(query: GetSalesOrdersDto): Promise<Order[]> {
    const { page = 1, limit = 50 } = query;

    return await this.repository.getOrders(page, limit);
  }
}
