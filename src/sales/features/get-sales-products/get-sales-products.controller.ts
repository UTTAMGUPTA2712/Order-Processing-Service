import { Controller, Get, Query } from '@nestjs/common';
import { GetSalesProductsHandler } from './get-sales-products.service';
import { GetSalesProductsCommand } from './get-sales-products.dto';

@Controller({ path: 'sales', version: '1' })
export class GetSalesProductsController {
  constructor(private readonly handler: GetSalesProductsHandler) {}

  @Get('products')
  async getSalesProductController(@Query() query: GetSalesProductsCommand) {
    return await this.handler.handle(query);
  }
}
