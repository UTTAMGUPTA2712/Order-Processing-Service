import { Controller, Get, Query } from '@nestjs/common';
import { GetBillingAccountsHandler } from './get-billing-accounts.service';
import { GetBillingAccountsCommand } from './get-billing-accounts.dto';

@Controller({ path: 'billing', version: '1' })
export class GetBillingAccountsController {
  constructor(private readonly handler: GetBillingAccountsHandler) {}

  @Get('accounts')
  async getBillingAccountsController(
    @Query() query: GetBillingAccountsCommand,
  ) {
    return await this.handler.handle(query);
  }
}
