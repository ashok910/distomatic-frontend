import { api } from "../lib/api"

export const getReceivedPOs = async () => {
  const res = await api.get("/purchase-orders/received")
  return res.data
}

export const getPOItems = async (poId: number) => {
  const res = await api.get(`/purchase-orders/${poId}/items`)
  return res.data
}

export const createPurchaseReturn = async (payload: any) => {
  const res = await api.post("/purchase-returns/", payload)
  return res.data
}
