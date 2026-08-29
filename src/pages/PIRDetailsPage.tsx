"use client"

import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"

import { api } from "../lib/api"

export default function PIRDetailsPage() {

  const { id } = useParams()

  const navigate = useNavigate()

  const [pir, setPir] = useState<any>(null)

  // =====================================================
  // FETCH PIR
  // =====================================================

  useEffect(() => {

    fetchPIR()

  }, [])

  const fetchPIR = async () => {

    const res = await api.get(`/pir/${id}`)

    setPir(res.data)
  }

  // =====================================================
  // LOADING
  // =====================================================

  if (!pir) {

    return (
      <div className="p-6">
        Loading...
      </div>
    )
  }

  // =====================================================
  // UI
  // =====================================================

  return (

    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

      {/* ================================================= */}
      {/* HEADER */}
      {/* ================================================= */}

      <div className="bg-white rounded-2xl shadow-sm p-6 flex justify-between items-center">

        <div>

        <h1 className="text-3xl font-bold text-indigo-700">PIR Details</h1>

          <p className="text-gray-500 mt-1">
            ERP Procurement Information Record
          </p>

        </div>

        <div className="flex items-center gap-3">

          <button
            onClick={() => navigate("/pir")}
            className="border px-4 py-2 rounded-lg"
          >
            Back
          </button>

          <span
            className={`
              px-4 py-2 rounded-lg text-sm font-semibold
              ${pir.status
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
              }
            `}
          >
            {pir.status ? "ACTIVE" : "INACTIVE"}
          </span>

        </div>

      </div>

      {/* ================================================= */}
      {/* BASIC INFORMATION */}
      {/* ================================================= */}

      <Section title="Basic Information">

        <Field label="PIR Code" value={pir.pir_code} />

        <Field label="Product" value={pir.product?.product} />

        <Field label="Vendor" value={pir.vendor?.name} />

        <Field
          label="Vendor Product Name"
          value={pir.vendor_product_name}
        />

        <Field
          label="Vendor Product Code"
          value={pir.vendor_product_code}
        />

      </Section>

      {/* ================================================= */}
      {/* PURCHASE PRICING */}
      {/* ================================================= */}

      <Section title="Purchase Pricing">

        <Field
          label="Purchase Price"
          value={`₹ ${pir.purchase_price}`}
        />

        <Field
          label="GST"
          value={`${pir.gst}%`}
        />

        <Field
          label="CESS"
          value={`${pir.cess}%`}
        />

        <Field
          label="Discount"
          value={`${pir.discount_percent}%`}
        />

        <Field
          label="Effective From"
          value={pir.price_effective_from}
        />

        <Field
          label="Effective To"
          value={pir.price_effective_to}
        />

      </Section>

      {/* ================================================= */}
      {/* UOM & PACKAGING */}
      {/* ================================================= */}

      <Section title="UOM & Packaging">

        <Field
          label="Purchase UOM"
          value={pir.purchase_uom?.uom_name}
        />

        <Field
          label="Minimum Order Qty"
          value={pir.minimum_order_qty}
        />

        <Field
          label="Reorder Qty"
          value={pir.reorder_qty}
        />

        <Field
          label="Inner Pack Qty"
          value={pir.inner_pack_qty}
        />

        <Field
          label="Master Pack Qty"
          value={pir.master_pack_qty}
        />

      </Section>

      {/* ================================================= */}
      {/* DELIVERY & LOGISTICS */}
      {/* ================================================= */}

      <Section title="Delivery & Logistics">

        <Field
          label="Lead Time"
          value={`${pir.lead_time_days} Days`}
        />

        <Field
          label="Delivery Location"
          value={pir.delivery_location}
        />

        <Field
          label="Transportation Mode"
          value={pir.transportation_mode}
        />

        <Field
          label="Unloading Required"
          value={pir.unloading_required ? "Yes" : "No"}
        />

      </Section>

      {/* ================================================= */}
      {/* PAYMENT TERMS */}
      {/* ================================================= */}

      <Section title="Payment & Commercial Terms">

        <Field
          label="Payment Terms"
          value={pir.payment_terms}
        />

        <Field
          label="Credit Days"
          value={pir.credit_days}
        />

        <Field
          label="Currency"
          value={pir.currency}
        />

        <Field
          label="Rate Contract No"
          value={pir.rate_contract_no}
        />

        <Field
          label="Agreement Expiry"
          value={pir.agreement_expiry}
        />

      </Section>

      {/* ================================================= */}
      {/* QUALITY CONTROL */}
      {/* ================================================= */}

      <Section title="Quality Control">

        <Field
          label="Quality Grade"
          value={pir.quality_grade}
        />

        <Field
          label="QC Required"
          value={pir.qc_required ? "Yes" : "No"}
        />

        <Field
          label="Batch Required"
          value={pir.batch_required ? "Yes" : "No"}
        />

        <Field
          label="Expiry Required"
          value={pir.expiry_required ? "Yes" : "No"}
        />

      </Section>

      {/* ================================================= */}
      {/* INVENTORY CONTROL */}
      {/* ================================================= */}

      <Section title="Inventory Control">

        <Field
          label="Shelf Life"
          value={pir.shelf_life}
        />

        <Field
          label="Shelf Life Deduction"
          value={pir.shelf_life_deduction_days}
        />

        <Field
          label="Preferred Vendor"
          value={pir.preferred_vendor ? "Yes" : "No"}
        />

        <Field
          label="Emergency Supplier"
          value={pir.emergency_supplier ? "Yes" : "No"}
        />

      </Section>

      {/* ================================================= */}
      {/* ANALYTICS */}
      {/* ================================================= */}

      <Section title="Analytics & Tracking">

        <Field
          label="Last Purchase Price"
          value={pir.last_purchase_price}
        />

        <Field
          label="Last Purchase Date"
          value={pir.last_purchase_date}
        />

        <Field
          label="Average Purchase Price"
          value={pir.average_purchase_price}
        />

        <Field
          label="Purchase Frequency"
          value={pir.purchase_frequency}
        />

      </Section>

      {/* ================================================= */}
      {/* SYSTEM CONTROL */}
      {/* ================================================= */}

      <Section title="System Control">

        <Field
          label="Remarks"
          value={pir.remarks}
        />

        <Field
          label="Deleted"
          value={pir.is_deleted ? "Yes" : "No"}
        />

      </Section>

    </div>
  )
}

/* ===================================================== */
/* SECTION */
/* ===================================================== */

function Section({
  title,
  children
}: any) {

  return (

    <div className="bg-white rounded-2xl shadow-sm p-6 space-y-5">

      <h2 className="text-xl font-bold text-indigo-600 border-b pb-3">
        {title}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

        {children}

      </div>

    </div>
  )
}

/* ===================================================== */
/* FIELD */
/* ===================================================== */

function Field({
  label,
  value
}: any) {

  return (

    <div className="space-y-1">

      <p className="text-sm text-gray-500">
        {label}
      </p>

      <div className="font-semibold text-gray-800 bg-gray-50 border rounded-lg px-4 py-3 min-h-[48px] flex items-center">

        {value || "-"}

      </div>

    </div>
  )
}