import { Event } from 'src/app/domain/common/event';

export class OrderPlaced extends Event {
  type = 'sales.order_placed';

  getBody() {
    return {
      order_id: this.payload.order_id,
      products: this.payload.products_id,
      customer_id: this.payload.customer_id,
      order_total: this.payload.total_amount,
    };
  }
}
