import { useParams } from "react-router-dom"
import InvoiceForm from "../components/InvoiceForm"
 
export default function InvoiceEditScreen() {
  const { id } = useParams<{ id: string }>()
  return <InvoiceForm mode="edit" invoiceId={id} />
}
 