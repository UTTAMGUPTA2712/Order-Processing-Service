import { Event } from 'src/app/domain/common/event';

export class OrderBilled extends Event {
  type = 'billing.order_billed';

  getBody() {
    return { order_id: this.payload.order_id };
  }
}
