import { InjectRepository } from '@nestjs/typeorm';
import { MessageBody } from 'src/shipping/infrastructure/processors/mark-shipping-label-as-placed/mark-shipping-label-as-placed.interface';

import { OrderRepository } from 'src/shipping/infrastructure/repositories/order/order.repository';

export class MarkShippingLabelAsPlacedHandler {
  constructor(
    @InjectRepository(OrderRepository)
    private readonly repository: OrderRepository,
  ) {}

  async handle(payload: MessageBody, transaction: any) {
    const shippingOrder = await this.repository.findOneOrder(
      payload.order_id,
      transaction,
    );

    shippingOrder.markAsPlaced();
    shippingOrder.setProducts(payload.products);

    return await this.repository.updateOrder(
      payload.order_id,
      shippingOrder,
      transaction,
    );
  }
}
