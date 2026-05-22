import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class AddBillingOrdersCommand {
  @IsUUID()
  @IsNotEmpty()
  order_id: string;

  @IsUUID()
  @IsNotEmpty()
  billing_account_id: string;

  @IsString()
  @IsNotEmpty()
  billing_address: string;
}
