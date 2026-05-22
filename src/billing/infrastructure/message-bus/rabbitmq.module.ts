import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { OutboxMessageRepository } from 'src/billing/infrastructure/repositories/outbox-message/outbox-message.repository';
import { TypeOrmModule } from 'src/billing/infrastructure/database/type-orm';
import { OutboxMessageRelay } from './outbox-message-relay.service';
import { ProducerService } from './rabbitmq/workers/producer.service';
import { RabbitmqConfigService } from './rabbitmq/config/rabbitmq-config.service';
import { ConsumerService } from './rabbitmq/workers/consumer.service';
import { DispatchMessages } from './cli-commands/dispatch-messages';
import { HandleMessages } from './cli-commands/handle-messages';
import { RabbitmqConfigurerService } from './rabbitmq/config/rabbitmq-configurer.service';
import { RabbitmqConnectionService } from './rabbitmq/config/rabbitmq-connection.service';
import { SignatureTypesModule } from '../processors/signature-type.module';
import { InboxMessageHandler } from './inbox-message-handler.service';
import { InboxMessageRepository } from '../repositories/inbox-message/inbox-message.repository';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule,
    SignatureTypesModule,
  ],
  providers: [
    DispatchMessages,
    HandleMessages,
    RabbitmqConfigService,
    RabbitmqConfigurerService,
    RabbitmqConnectionService,
    ProducerService,
    OutboxMessageRepository,
    InboxMessageHandler,
    InboxMessageRepository,
    OutboxMessageRelay,
    ConsumerService,
  ],
})
export class RabbitmqModule {}
