import { Body, Controller, Post } from '@nestjs/common';
import { AddBillingOrdersHandler } from './add-billing-orders.service';
import { AddBillingOrdersCommand } from './add-billing-orders.dto';

@Controller({ path: 'billing', version: '1' })
export class AddBillingOrdersController {
  constructor(private readonly handler: AddBillingOrdersHandler) {}

  @Post('orders')
  async addBillingOrdersController(@Body() body: AddBillingOrdersCommand) {
    await this.handler.handle(body);
    return { message: 'Billing Order created' };
  }
}
