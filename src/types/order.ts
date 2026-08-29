export type OrderStatus =
  | "DRAFT"
  | "RELEASED"
  | "APPROVED"
  | "REJECTED"
  | "STOCK_RECEIVED"
  | "PAID"
  | "CLOSED"

export interface OrderItem {
  product_id: number
  product_name?: string
  quantity: number
  price: number
  line_total: number
}

export interface Order {
  id: number
  customer_id: number
  customer_name?: string
  status: OrderStatus
  grand_total: number
  paid_amount?: number
  rejection_reason?: string
  items: OrderItem[]
}

export interface User {
  id: number
  role:
    | "SALES_AGENT"
    | "FINANCIAL_AGENT"
    | "OWNER"
    | "OWNER_AGENT"
}
