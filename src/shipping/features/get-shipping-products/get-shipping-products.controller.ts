import { Controller, Get, Query } from '@nestjs/common';
import { GetShippingProductsCommand } from './get-shipping-products.dto';
import { GetShippingProductsHandler } from './get-shipping-products.service';

@Controller({ path: 'shipping', version: '1' })
export class GetShippingProductsController {
  constructor(private readonly handler: GetShippingProductsHandler) {}

  @Get('products')
  async getShippingProductsController(
    @Query() query: GetShippingProductsCommand,
  ) {
    return await this.handler.handle(query);
  }
}
