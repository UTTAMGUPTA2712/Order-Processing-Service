import { Body, Controller, Post } from '@nestjs/common';
import { AddSalesOrdersHandler } from './add-sales-orders.service';
import { AddSalesOrdersCommand } from './add-sales-orders.dto';

@Controller({ path: 'sales', version: '1' })
export class AddSalesOrdersController {
  constructor(private readonly handler: AddSalesOrdersHandler) {}

  @Post('orders')
  async addSalesOrdersController(
    @Body() body: AddSalesOrdersCommand,
  ): Promise<{ message: string }> {
    await this.handler.handle(body);
    return { message: 'Order Created' };
  }
}
