import { Body, Controller, Post } from '@nestjs/common';
import { AddShippingOrdersHandler } from './add-shipping-orders.service';
import { AddShippingOrdersCommand } from './add-shipping-orders.dto';

@Controller({ path: 'shipping', version: '1' })
export class AddShippingOrdersController {
  constructor(private readonly handler: AddShippingOrdersHandler) {}

  @Post('orders')
  async addShippingOrdersController(
    @Body() body: AddShippingOrdersCommand,
  ): Promise<{ message: string }> {
    await this.handler.handle(body);
    return { message: 'Shipping order created successfully' };
  }
}
