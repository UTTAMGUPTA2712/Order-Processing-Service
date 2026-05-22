import { Event } from 'src/app/domain/common/event';

export class OrderRefunded extends Event {
  type = 'billing.order_refunded';

  getBody() {
    return { order_id: this.payload.order_id };
  }
}
