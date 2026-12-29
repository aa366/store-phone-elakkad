import type {
  CreateOrderRequest,
  CreateOrderResponse,
  Order,
} from "@/types/store";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`تعذر الوصول للخدمة (${response.status})`);
  }

  return response.json() as Promise<T>;
}

export function createOrder(payload: CreateOrderRequest) {
  return request<CreateOrderResponse>("/api/orders", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getOrders() {
  return request<Order[]>("/api/orders");
}
