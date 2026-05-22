import { Module } from '@nestjs/common';
import { CancelOrderModule } from './cancel-order/cancel-order.module';
import { MarkOrderAsReadyToShipModule } from './mark-order-as-ready-to-ship/mark-order-as-ready-to-ship.module';
import { MarkOrderPaymentFailedModule } from './mark-order-payment-failed/mark-order-payment-failed.module';
import { TypeOrmModule } from '../database/type-orm';
import { SignatureTypes } from './signature-types.service';
import { MarkOrderAsBilledModule } from './mark-order-as-billed/mark-order-as-billed.module';

@Module({
  imports: [
    TypeOrmModule,
    CancelOrderModule,
    MarkOrderAsReadyToShipModule,
    MarkOrderPaymentFailedModule,
    MarkOrderAsBilledModule,
  ],
  providers: [SignatureTypes],
  exports: [SignatureTypes],
})
export class SignatureTypesModule {}
