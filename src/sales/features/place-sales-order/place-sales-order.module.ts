import { Module } from '@nestjs/common';
import { PlaceSalesOrderController } from './place-sales-order.controller';
import { PlaceSalesOrderHandler } from './place-sales-order.service';
import { OrderRepository } from 'src/sales/infrastructure/repositories/order/order.repository';
import { OutboxMessageRepository } from 'src/sales/infrastructure/repositories/outbox-message/outbox-message.repository';

@Module({
  controllers: [PlaceSalesOrderController],
  providers: [PlaceSalesOrderHandler, OrderRepository, OutboxMessageRepository],
})
export class PlaceSalesOrderModule {}
