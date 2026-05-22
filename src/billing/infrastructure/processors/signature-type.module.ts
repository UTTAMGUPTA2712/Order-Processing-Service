import { Module } from '@nestjs/common';
import { BillOrderModule } from './bill-order/bill-order.module';
import { RefundOrderModule } from './refund-order/refund-order.module';
import { TypeOrmModule } from '../database/type-orm';
import { SignatureTypes } from './signature-types.service';

@Module({
  imports: [TypeOrmModule, BillOrderModule, RefundOrderModule],
  providers: [SignatureTypes],
  exports: [SignatureTypes],
})
export class SignatureTypesModule {}
