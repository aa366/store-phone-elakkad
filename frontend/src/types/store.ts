export type ProductKind = "mobile" | "accessory" | "repair" | "recharge";

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  color: string;
  kind: ProductKind;
  emoji?: string;
  image?: string;
  specs?: string[];
}

export interface Brand {
  id: string;
  name: string;
  color: string;
  image: string;
  models: Product[];
}

export interface CartItem {
  id: string;
  quantity: number;
}

export interface CreateOrderRequest {
  productName: string;
  price: number | string;
  selectedOption: string;
}

export interface Order {
  id: number;
  created_at?: string;
  product_name?: string;
  price?: number;
  selected_option?: string;
  productName?: string;
  selectedOption?: string;
}

export interface CreateOrderResponse {
  success: boolean;
  message: string;
  order: {
    id: number;
    productName: string;
    price: number | string;
    selectedOption: string;
  };
}

