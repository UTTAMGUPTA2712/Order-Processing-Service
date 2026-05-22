import { Type } from 'class-transformer';
import { IsArray, IsInt, IsNotEmpty, IsUUID, ValidateNested } from 'class-validator';

export class AddSalesOrdersCommand {
  @IsUUID()
  @IsNotEmpty()
  order_id: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => Product)
  @IsNotEmpty()
  products_id: [
    {
      id: string;
      quantity: number;
    },
  ];

  @IsUUID()
  @IsNotEmpty()
  customer_id: string;
}

class Product {
  @IsUUID()
  @IsNotEmpty()
  id: string;

  @IsInt()
  quantity: number;
}
