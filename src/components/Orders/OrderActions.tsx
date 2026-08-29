import axios from "@/lib/api"
import { Order, User } from "@/types/order"

interface Props {
  order: Order
  user: User
  refresh: () => void
}

export default function OrderActions({
  order,
  user,
  refresh,
}: Props) {
  const role = user?.role
  const status = order?.status

  const updateStatus = async (
    endpoint: string,
    payload?: object
  ) => {
    try {
      await axios.post(`/orders/${order.id}/${endpoint}`, payload)
      refresh()
    } catch (err: any) {
      alert(err.response?.data?.detail || "Action failed")
    }
  }

  const handleReject = async () => {
    const reason = prompt("Enter rejection reason:")
    if (!reason) return

    await updateStatus("reject", {
      rejection_reason: reason,
    })
  }

  const handlePayment = async () => {
    const amount = prompt("Enter payment amount:")
    if (!amount) return

    await updateStatus("payment", {
      amount: Number(amount),
      payment_method: "CASH",
    })
  }

  return (
    <div className="flex gap-3 mt-4 flex-wrap">

      {/* SALES */}
      {role === "SALES_AGENT" &&
        (status === "DRAFT" || status === "REJECTED") && (
          <button
            onClick={() => updateStatus("release")}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Release
          </button>
        )}

      {/* FINANCE APPROVE / REJECT */}
      {role === "FINANCIAL_AGENT" && status === "RELEASED" && (
        <>
          <button
            onClick={() => updateStatus("approve")}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Approve
          </button>

          <button
            onClick={handleReject}
            className="bg-red-600 text-white px-4 py-2 rounded"
          >
            Reject
          </button>
        </>
      )}

      {/* RECEIVE STOCK */}
      {role === "FINANCIAL_AGENT" && status === "APPROVED" && (
        <button
          onClick={() => updateStatus("receive-stock")}
          className="bg-purple-600 text-white px-4 py-2 rounded"
        >
          Receive Stock
        </button>
      )}

      {/* PAYMENT */}
      {role === "FINANCIAL_AGENT" && status === "STOCK_RECEIVED" && (
        <button
          onClick={handlePayment}
          className="bg-emerald-700 text-white px-4 py-2 rounded"
        >
          Record Payment
        </button>
      )}

      {/* CLOSE */}
      {role === "FINANCIAL_AGENT" && status === "PAID" && (
        <button
          onClick={() => updateStatus("close")}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Close Order
        </button>
      )}
    </div>
  )
}
