import { Injectable } from '@nestjs/common';
import { MarkShippingLabelAsBilled } from './mark-shipping-label-as-billed/mark-shipping-label-as-billed';
import { MarkShippingLabelAsPlaced } from './mark-shipping-label-as-placed/mark-shipping-label-as-placed';

@Injectable()
export class SignatureTypes {
  constructor(
    private readonly markShippingLabelAsBilled: MarkShippingLabelAsBilled,
    private readonly markShippingLabelAsPlaced: MarkShippingLabelAsPlaced,
  ) {}
  public signatureTypes: Record<string, any[]> = {
    'sales.order_placed': [this.markShippingLabelAsPlaced],
    'billing.order_billed': [this.markShippingLabelAsBilled],
  };

  public getSignatureTypes(): Record<string, any[]> {
    return this.signatureTypes;
  }
}
