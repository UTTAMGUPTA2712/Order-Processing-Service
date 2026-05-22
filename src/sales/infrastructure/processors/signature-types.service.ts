import { Injectable } from '@nestjs/common';
import { MarkOrderAsReadyToShip } from './mark-order-as-ready-to-ship/mark-order-as-ready-to-ship';
import { MarkOrderPaymentFailed } from './mark-order-payment-failed/mark-order-payment-failed';
import { CancelOrder } from './cancel-order/cancel-order';
import { MarkOrderAsBilled } from './mark-order-as-billed/mark-order-as-billed';

@Injectable()
export class SignatureTypes {
  constructor(
    private readonly markOrderAsBilled: MarkOrderAsBilled,
    private readonly markOrderAsReadyToShip: MarkOrderAsReadyToShip,
    private readonly markOrderPaymentFailed: MarkOrderPaymentFailed,
    private readonly cancelOrder: CancelOrder,
  ) {}
  public signatureTypes: Record<string, any[]> = {
    'billing.order_billed': [this.markOrderAsBilled],
    'billing.payment_failed': [this.markOrderPaymentFailed],
    'billing.order_refunded': [this.cancelOrder],
    'shipping.shipping_label_created': [this.markOrderAsReadyToShip],
  };

  public getSignatureTypes(): Record<string, any[]> {
    return this.signatureTypes;
  }
}
