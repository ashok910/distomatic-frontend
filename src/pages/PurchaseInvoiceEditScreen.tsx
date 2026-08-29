import { useParams } from "react-router-dom"

import PurchaseInvoiceForm
from "../components/PurchaseInvoiceForm"

export default function PurchaseInvoiceEditScreen() {

  const { id } = useParams()

  return (
    <PurchaseInvoiceForm
      mode="edit"
      invoiceId={id}
    />
  )
}