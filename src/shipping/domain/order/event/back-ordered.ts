import { Event } from 'src/app/domain/common/event';

export class BackOrdered extends Event {
  type = 'shipping.back_ordered';

  getBody() {
    return { order_id: this.payload.order_id };
  }
}
