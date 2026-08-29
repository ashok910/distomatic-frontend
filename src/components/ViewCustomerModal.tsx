// interface Props {
//   customer: any
//   onClose: () => void
// }

// export default function ViewCustomerModal({ customer, onClose }: Props) {

//   const Row = ({ label, value }: any) => (
//     <div className="grid grid-cols-2 gap-2 py-1">
//       <span className="text-gray-600">{label}</span>
//       <span className="font-medium">{value ?? "-"}</span>
//     </div>
//   )

//   return (
//     <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
//       <div className="bg-white w-[600px] rounded-xl p-6 max-h-[90vh] overflow-y-auto">
//         <h2 className="text-2xl font-bold text-indigo-700 mb-4">
//           Customer Details
//         </h2>

//         <div className="space-y-2 text-sm">
//           <Row label="Customer Name" value={customer.name} />
//           <Row label="Short Name" value={customer.short_name} />
//           <Row label="Owner Name" value={customer.owner_name} />
//           <Row label="Phone" value={customer.phone} />
//           <Row label="Address" value={customer.address} />
//           <Row label="City" value={customer.city} />
//           <Row label="State" value={customer.state} />
//           <Row label="Country" value={customer.country} />
//           <Row label="Pincode" value={customer.pincode} />

//           {/* 🔥 CLEAN BEAT DISPLAY */}
//           <Row
//             label="Beat"
//             value={customer.beat_rel?.beat_name || "-"}
//           />

//           <Row
//             label="Payment Term"
//             value={
//               customer.payment_term_rel
//                 ? `${customer.payment_term_rel.name} (${customer.payment_term_rel.days} days)`
//                 : "-"
//             }
//           />

//           <Row label="Customer Type" value={customer.customer_type} />
//           <Row label="Credit Limit" value={customer.credit_limit} />
//           <Row label="Outstanding Amount" value={customer.outstanding_amount} />
//           <Row label="Latitude" value={customer.latitude} />
//           <Row label="Longitude" value={customer.longitude} />
//         </div>

//         <div className="flex justify-end mt-6">
//           <button
//             onClick={onClose}
//             className="bg-indigo-600 text-white px-6 py-2 rounded"
//           >
//             Close
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }



// before workflow

// interface Props {
//   customer: any
//   onClose: () => void
// }

// export default function ViewCustomerModal({ customer, onClose }: Props) {

//   const Row = ({ label, value }: any) => (
//     <div className="grid grid-cols-2 gap-2 py-1">
//       <span className="text-gray-600">{label}</span>
//       <span className="font-medium">{value ?? "-"}</span>
//     </div>
//   )

//   return (
//     <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
//       <div className="bg-white w-[600px] rounded-xl p-6 max-h-[90vh] overflow-y-auto">

//         <h2 className="text-2xl font-bold text-indigo-700 mb-4">
//           Customer Details
//         </h2>

//         <div className="space-y-2 text-sm">
//           <Row label="Customer Name" value={customer.name} />
//           <Row label="Short Name" value={customer.short_name} />
//           <Row label="Owner Name" value={customer.owner_name} />
//           <Row label="Phone" value={customer.phone} />
//           <Row label="Address" value={customer.address} />
//           <Row label="City" value={customer.city} />
//           <Row label="State" value={customer.state} />
//           <Row label="Country" value={customer.country} />
//           <Row label="Pincode" value={customer.pincode} />

//           {/* ✅ CLEAN BEAT DISPLAY */}
//           <Row
//             label="Beat"
//             value={customer.beat_name || "-"}
//           />

//           <Row
//             label="Payment Term"
//             value={
//               customer.payment_term_name
//                 ? `${customer.payment_term_name} (${customer.payment_term_days} days)`
//                 : "-"
//             }
//           />

//           <Row label="Customer Type" value={customer.customer_type} />
//           <Row label="Credit Limit" value={customer.credit_limit} />
//           <Row label="Outstanding Amount" value={customer.outstanding_amount} />
//           <Row label="Latitude" value={customer.latitude} />
//           <Row label="Longitude" value={customer.longitude} />
//         </div>

//         <div className="flex justify-end mt-6">
//           <button
//             onClick={onClose}
//             className="bg-indigo-600 text-white px-6 py-2 rounded"
//           >
//             Close
//           </button>
//         </div>

//       </div>
//     </div>
//   )
// }





import { useEffect, type ReactNode } from "react"

/* ─── TYPES ─────────────────────────────────────────────────── */
interface CustomerUserRef {
  name?: string | null
  role?: string | null
}

interface Customer {
  id?: number | string

  customer_code?: string | null
  external_customer_code?: string | null
  name?: string | null
  short_name?: string | null
  owner_name?: string | null
  customer_type?: string | null
  customer_category?: string | null
  customer_group?: string | null
  customer_segment?: string | null
  channel_type?: string | null
  priority?: string | null
  risk_level?: string | null
  status?: string | null

  phone?: string | null
  alternate_phone?: string | null
  whatsapp_number?: string | null
  email?: string | null
  contact_person?: string | null
  contact_person_phone?: string | null

  gst_number?: string | null
  gst?: string | null
  gst_type?: string | null
  pan_number?: string | null
  tax_state_code?: string | null

  address?: string | null
  city?: string | null
  state?: string | null
  country?: string | null
  pincode?: string | null

  billing_address?: string | null
  billing_city?: string | null
  billing_state?: string | null
  billing_pincode?: string | null

  shipping_address?: string | null
  shipping_city?: string | null
  shipping_state?: string | null
  shipping_pincode?: string | null

  beat_name?: string | null
  payment_term_name?: string | null
  payment_term_days?: number | null
  credit_days?: number | null
  billing_cycle?: string | null
  visit_frequency?: string | null
  price_list_id?: number | string | null
  price_list_name?: string | null

  credit_limit?: number | string | null
  outstanding_amount?: number | string | null
  opening_balance?: number | string | null
  opening_balance_type?: string | null
  discount_percent?: number | string | null
  special_discount_percent?: number | string | null
  demand_level?: string | null

  bank_name?: string | null
  bank_branch?: string | null
  bank_account_number?: string | null
  bank_ifsc?: string | null

  latitude?: number | string | null
  longitude?: number | string | null

  last_order_at?: string | null
  last_payment_at?: string | null
  last_visit_at?: string | null
  activation_date?: string | null
  deactivation_date?: string | null

  notes?: string | null
  remarks?: string | null
  reject_reason?: string | null

  created_by?: string | null
  updated_by?: string | null
  approved_by?: string | null
  deleted_by?: string | null
  created_by_user?: CustomerUserRef | null
  updated_by_user?: CustomerUserRef | null
  approved_by_user?: CustomerUserRef | null
  deleted_by_user?: CustomerUserRef | null

  created_at?: string | null
  updated_at?: string | null
  approved_at?: string | null
  deleted_at?: string | null
}

interface Props {
  customer: Customer | null | undefined
  onClose: () => void
}

/* ─── SHARED SUB-COMPONENTS (hoisted out so they aren't
     recreated on every render of the modal) ────────────────── */
function Row({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="grid grid-cols-2 gap-4 py-2 border-b border-gray-100">
      <span className="text-gray-600">{label}</span>

      <span className="font-medium text-gray-900 break-words">
        {value !== null && value !== undefined && value !== "" ? value : "-"}
      </span>
    </div>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold text-indigo-700 mb-3 border-b pb-2">
        {title}
      </h3>

      <div className="space-y-0">{children}</div>
    </div>
  )
}

/* ─── FORMATTERS ─────────────────────────────────────────────── */
const formatDate = (value: unknown) => {
  if (!value) return "-"

  try {
    const d = new Date(value as string)
    if (Number.isNaN(d.getTime())) return String(value)
    return d.toLocaleDateString()
  } catch {
    return String(value)
  }
}

const formatMoney = (value: unknown) => {
  if (value === null || value === undefined || value === "") {
    return "-"
  }

  const number = Number(value)

  if (Number.isNaN(number)) {
    return String(value)
  }

  return number.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

/* ══════════════════════ MAIN COMPONENT ══════════════════════ */
export default function ViewCustomerModal({ customer, onClose }: Props) {
  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [onClose])

  if (!customer) return null

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="customer-modal-title"
        className="bg-white w-[850px] max-w-full rounded-xl shadow-xl max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="sticky top-0 bg-white z-10 border-b px-6 py-4 flex justify-between items-center">
          <div>
            <h2
              id="customer-modal-title"
              className="text-2xl font-bold text-indigo-700"
            >
              Customer Details
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              {customer.customer_code
                ? customer.customer_code
                : `Customer #${customer.id}`}
            </p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close"
            className="text-gray-500 hover:text-gray-800 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          {/* =====================================================
              BASIC INFORMATION
          ===================================================== */}

          <Section title="Basic Information">
            <Row label="Customer Code" value={customer.customer_code} />
            <Row
              label="External Customer Code"
              value={customer.external_customer_code}
            />
            <Row label="Customer Name" value={customer.name} />
            <Row label="Short Name" value={customer.short_name} />
            <Row label="Owner Name" value={customer.owner_name} />
            <Row label="Customer Type" value={customer.customer_type} />
            <Row
              label="Customer Category"
              value={customer.customer_category}
            />
            <Row label="Customer Group" value={customer.customer_group} />
            <Row label="Customer Segment" value={customer.customer_segment} />
            <Row label="Channel Type" value={customer.channel_type} />
            <Row label="Priority" value={customer.priority} />
            <Row label="Risk Level" value={customer.risk_level} />
            <Row label="Status" value={customer.status} />
          </Section>

          {/* =====================================================
              CONTACT INFORMATION
          ===================================================== */}

          <Section title="Contact Information">
            <Row label="Phone" value={customer.phone} />
            <Row label="Alternate Phone" value={customer.alternate_phone} />
            <Row label="WhatsApp Number" value={customer.whatsapp_number} />
            <Row label="Email" value={customer.email} />
            <Row label="Contact Person" value={customer.contact_person} />
            <Row
              label="Contact Person Phone"
              value={customer.contact_person_phone}
            />
          </Section>

          {/* =====================================================
              TAX INFORMATION
          ===================================================== */}

          <Section title="Tax & Compliance">
            <Row
              label="GST Number"
              value={customer.gst_number || customer.gst}
            />
            <Row label="GST Type" value={customer.gst_type} />
            <Row label="PAN Number" value={customer.pan_number} />
            <Row label="Tax State Code" value={customer.tax_state_code} />
          </Section>

          {/* =====================================================
              ADDRESS
          ===================================================== */}

          <Section title="Address Details">
            <Row label="Address" value={customer.address} />
            <Row label="City" value={customer.city} />
            <Row label="State" value={customer.state} />
            <Row label="Country" value={customer.country} />
            <Row label="Pincode" value={customer.pincode} />
          </Section>

          {/* =====================================================
              BILLING ADDRESS
          ===================================================== */}

          <Section title="Billing Address">
            <Row label="Billing Address" value={customer.billing_address} />
            <Row label="Billing City" value={customer.billing_city} />
            <Row label="Billing State" value={customer.billing_state} />
            <Row label="Billing Pincode" value={customer.billing_pincode} />
          </Section>

          {/* =====================================================
              SHIPPING ADDRESS
          ===================================================== */}

          <Section title="Shipping Address">
            <Row label="Shipping Address" value={customer.shipping_address} />
            <Row label="Shipping City" value={customer.shipping_city} />
            <Row label="Shipping State" value={customer.shipping_state} />
            <Row label="Shipping Pincode" value={customer.shipping_pincode} />
          </Section>

          {/* =====================================================
              BEAT & PAYMENT
          ===================================================== */}

          <Section title="Sales & Payment">
            <Row label="Beat" value={customer.beat_name} />
            <Row
              label="Payment Term"
              value={
                customer.payment_term_name
                  ? `${customer.payment_term_name} (${customer.payment_term_days ?? 0} days)`
                  : "-"
              }
            />
            <Row label="Credit Days" value={customer.credit_days} />
            <Row label="Billing Cycle" value={customer.billing_cycle} />
            <Row label="Visit Frequency" value={customer.visit_frequency} />
            <Row
              label="Price List"
              value={customer.price_list_name || customer.price_list_id}
            />
          </Section>

          {/* =====================================================
              FINANCIAL DETAILS
          ===================================================== */}

          <Section title="Financial Details">
            <Row
              label="Credit Limit"
              value={formatMoney(customer.credit_limit)}
            />
            <Row
              label="Outstanding Amount"
              value={formatMoney(customer.outstanding_amount)}
            />
            <Row
              label="Opening Balance"
              value={formatMoney(customer.opening_balance)}
            />
            <Row
              label="Opening Balance Type"
              value={customer.opening_balance_type}
            />
            <Row
              label="Discount %"
              value={
                customer.discount_percent !== null &&
                customer.discount_percent !== undefined
                  ? `${customer.discount_percent}%`
                  : "-"
              }
            />
            <Row
              label="Special Discount %"
              value={
                customer.special_discount_percent !== null &&
                customer.special_discount_percent !== undefined
                  ? `${customer.special_discount_percent}%`
                  : "-"
              }
            />
            <Row label="Demand Level" value={customer.demand_level} />
          </Section>

          {/* =====================================================
              BANK DETAILS
          ===================================================== */}

          <Section title="Bank Details">
            <Row label="Bank Name" value={customer.bank_name} />
            <Row label="Bank Branch" value={customer.bank_branch} />
            <Row
              label="Bank Account Number"
              value={customer.bank_account_number}
            />
            <Row label="Bank IFSC" value={customer.bank_ifsc} />
          </Section>

          {/* =====================================================
              LOCATION
          ===================================================== */}

          <Section title="Location">
            <Row label="Latitude" value={customer.latitude} />
            <Row label="Longitude" value={customer.longitude} />
          </Section>

          {/* =====================================================
              ACTIVITY
          ===================================================== */}

          <Section title="Customer Activity">
            <Row label="Last Order" value={formatDate(customer.last_order_at)} />
            <Row
              label="Last Payment"
              value={formatDate(customer.last_payment_at)}
            />
            <Row label="Last Visit" value={formatDate(customer.last_visit_at)} />
            <Row
              label="Activation Date"
              value={formatDate(customer.activation_date)}
            />
            <Row
              label="Deactivation Date"
              value={formatDate(customer.deactivation_date)}
            />
          </Section>

          {/* =====================================================
              NOTES
          ===================================================== */}

          <Section title="Notes & Remarks">
            <Row label="Notes" value={customer.notes} />
            <Row label="Remarks" value={customer.remarks} />
            <Row label="Reject Reason" value={customer.reject_reason} />
          </Section>

          {/* =====================================================
              AUDIT
          ===================================================== */}

          <Section title="Audit Information">
            <Row
              label="Created By"
              value={
                customer.created_by_user?.name
                  ? `${customer.created_by_user.name} (${customer.created_by_user.role})`
                  : customer.created_by
              }
            />
            <Row
              label="Updated By"
              value={
                customer.updated_by_user?.name
                  ? `${customer.updated_by_user.name} (${customer.updated_by_user.role})`
                  : customer.updated_by
              }
            />
            <Row
              label="Approved By"
              value={
                customer.approved_by_user?.name
                  ? `${customer.approved_by_user.name} (${customer.approved_by_user.role})`
                  : customer.approved_by
              }
            />
            <Row
              label="Deleted By"
              value={
                customer.deleted_by_user?.name
                  ? `${customer.deleted_by_user.name} (${customer.deleted_by_user.role})`
                  : customer.deleted_by
              }
            />
            <Row label="Created At" value={formatDate(customer.created_at)} />
            <Row label="Updated At" value={formatDate(customer.updated_at)} />
            <Row label="Approved At" value={formatDate(customer.approved_at)} />
            <Row label="Deleted At" value={formatDate(customer.deleted_at)} />
          </Section>

          {/* =====================================================
              CLOSE
          ===================================================== */}

          <div className="flex justify-end pt-4 border-t">
            <button
              onClick={onClose}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}