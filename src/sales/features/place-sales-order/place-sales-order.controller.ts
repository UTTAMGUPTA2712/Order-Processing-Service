import { Controller, Patch, Param } from '@nestjs/common';
import { PlaceSalesOrderHandler } from './place-sales-order.service';

@Controller({ path: 'sales', version: '1' })
export class PlaceSalesOrderController {
  constructor(private readonly handler: PlaceSalesOrderHandler) {}

  @Patch(':id/place')
  async placeOrder(@Param('id') id: string): Promise<{ message: string }> {
    await this.handler.handle(id);
    return { message: 'Order placed successfully' };
  }
}
