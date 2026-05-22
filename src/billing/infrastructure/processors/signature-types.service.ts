import { Injectable } from '@nestjs/common';
import { BillOrder } from './bill-order/bill-order';
import { RefundOrder } from './refund-order/refund-order';

@Injectable()
export class SignatureTypes {
  constructor(
    private readonly billOrder: BillOrder,
    private readonly refundOrder: RefundOrder,
  ) { }
  public signatureTypes: Record<string, any[]> = {
    'sales.order_placed': [this.billOrder],
    'shipping.back_ordered': [this.refundOrder],
  };

  public getSignatureTypes(): Record<string, any[]> {
    return this.signatureTypes;
  }
}
