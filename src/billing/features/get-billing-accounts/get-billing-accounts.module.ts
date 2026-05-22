import { Module } from '@nestjs/common';
import { GetBillingAccountsController } from './get-billing-accounts.controller';
import { GetBillingAccountsHandler } from './get-billing-accounts.service';
import { BillingAccountRepository } from 'src/billing/infrastructure/repositories/billing-account/billing-account.repository';

@Module({
  controllers: [GetBillingAccountsController],
  providers: [GetBillingAccountsHandler, BillingAccountRepository],
})
export class GetBillingAccountsModule {}
