export interface GetSalesProductsInterface {
  page?: number;
  limit?: number;
  products_id?: string[];
}

export interface SalesProduct {
  product_id: string;
  price: number;
}

