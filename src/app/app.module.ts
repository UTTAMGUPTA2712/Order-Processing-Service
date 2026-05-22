import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppHandler } from './app.service';
import { TypeOrmModule } from './infrastructure/database/type-orm';
import { ConfigModule } from '@nestjs/config';
import { SalesModule } from 'src/sales/features/sales.module';
import { BillingModule } from 'src/billing/features/billing.module';
import { ShippingModule } from 'src/shipping/features/shipping.module';
import { ProductsCatalogModule } from 'src/product-catalog/features/product-catalog.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule,
    SalesModule,
    BillingModule,
    ProductsCatalogModule,
    ShippingModule,
  ],
  controllers: [AppController],
  providers: [AppHandler],
})
export class AppModule {}
