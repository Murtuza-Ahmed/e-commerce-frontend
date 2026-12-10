import type { Order } from "../types";
import { dummyOrders } from "./orders";

/**
 * Orders data adapter (Phase S3) — catalog adapter wala hi pattern:
 * aaj dummy orders (`data/orders.ts`), P3 orders API par sirf
 * `ordersAdapter` ki implementation badlegi. Dummy data file
 * byte-identical rehti hai.
 */
export interface OrdersAdapter {
  listOrders(): Order[];
}

export const dummyOrdersAdapter: OrdersAdapter = {
  listOrders: () => dummyOrders,
};

/** P3 swap point: orders API adapter yahan lagega. */
export const ordersAdapter: OrdersAdapter = dummyOrdersAdapter;
