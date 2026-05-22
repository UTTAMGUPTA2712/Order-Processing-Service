import { Controller, Get, Query } from '@nestjs/common';
import { GetSalesOrdersHandler } from './get-sales-orders.service';
import { GetSalesOrdersDto } from './get-sales-orders.dto';
import { Order } from 'src/sales/domain/order/order.entity';

@Controller({ path: 'sales', version: '1' })
export class GetSalesOrdersController {
  constructor(private readonly handler: GetSalesOrdersHandler) {}

  @Get('orders')
  async getSalesOrdersController(
    @Query() query: GetSalesOrdersDto,
  ): Promise<Order[]> {
    return await this.handler.handle(query);
  }
}
