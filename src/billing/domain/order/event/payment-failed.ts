import { Event } from 'src/app/domain/common/event';

export class PaymentFailed extends Event {
  type = 'billing.payment_failed';

  getBody() {
    return { order_id: this.payload.order_id };
  }
}
