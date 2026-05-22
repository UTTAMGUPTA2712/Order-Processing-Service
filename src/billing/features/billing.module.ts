import { Module } from '@nestjs/common';
import { GetBillingAccountsModule } from './get-billing-accounts/get-billing-accounts.module';
import { AddBillingOrdersModule } from './add-billing-orders/add-billing-orders.module';

@Module({
  imports: [GetBillingAccountsModule, AddBillingOrdersModule],
  controllers: [],
  providers: [],
})
export class BillingModule {}
