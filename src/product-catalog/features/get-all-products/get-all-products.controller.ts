import { Controller, Get, Query } from "@nestjs/common";
import { GetAllProductsHandler } from "./get-all-products.service";
import { GetAllProductsCommand } from "./get-all-products.dto";

@Controller({ path: 'products-catalog', version: '1' })
export class GetAllProductsController {
  constructor(private readonly handler: GetAllProductsHandler) {}

  @Get('products')
  async getSalesProductController(@Query() query: GetAllProductsCommand) {
    return await this.handler.handle(query);
  }
}