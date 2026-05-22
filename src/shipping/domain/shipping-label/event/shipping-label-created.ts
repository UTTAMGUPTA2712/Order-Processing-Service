import { Event } from 'src/app/domain/common/event';

export class ShippingLabelCreated extends Event {
  type = 'shipping.shipping_label_created';

  getBody() {
    return { order_id: this.payload.order_id };
  }
}
