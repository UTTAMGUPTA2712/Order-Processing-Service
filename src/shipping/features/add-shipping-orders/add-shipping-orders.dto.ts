import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class AddShippingOrdersCommand {
  @IsUUID()
  @IsNotEmpty()
  order_id: string;

  @IsString()
  @IsNotEmpty()
  shipping_address: string;
}
