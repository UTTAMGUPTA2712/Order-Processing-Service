import { Module } from '@nestjs/common';
import { MarkShippingLabelAsBilledModule } from './mark-shipping-label-as-billed/mark-shipping-label-as-billed.module';
import { MarkShippingLabelAsPlacedModule } from './mark-shipping-label-as-placed/mark-shipping-label-as-placed.module';
import { TypeOrmModule } from '../database/type-orm';
import { SignatureTypes } from './signature-types.service';

@Module({
  imports: [
    TypeOrmModule,
    MarkShippingLabelAsBilledModule,
    MarkShippingLabelAsPlacedModule,
  ],
  providers: [SignatureTypes],
  exports: [SignatureTypes],
})
export class SignatureTypesModule {}
