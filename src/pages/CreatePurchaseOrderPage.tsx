// // v1



"use client"
import { useEffect, useState } from "react"
import { Plus, Trash2, Package, ShoppingCart, ChevronDown } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { api } from "../lib/api"

/* ================= TYPES ================= */
interface Vendor {
  id: number
  name: string
}
interface Product {
  pir_id: number
  product_id: number
  product_name: string
  purchase_price: number
  gst: number
  uom: string
  moq: number
  lead_time_days: number
  pcs_per_box: number
  box_per_crate: number
  vendor_product_code?: string
  vendor_product_name?: string
}
const UOM_MAP = {
  PCS: 1,
  BOX: 3,
  CRATE: 4,
}
interface POItem {
  pir_id: number | null
  product_id: number | null
  qty: number
  uom_id: number
  pcs_per_box: number
  box_per_crate: number
  pcs_price: number
  box_price: number
  crate_price: number
  gst: number
  discount_percent: number
  cess_percent: number
  amount: number
  base_qty: number
  subtotal: number
  gst_amount: number
  cess_amount: number
  discount_amount: number
}

/* ================= HELPERS ================= */
function calcItem(item: POItem, qty: number, uom_id: number, discount_percent?: number): POItem {
  const disc = discount_percent !== undefined ? discount_percent : item.discount_percent
  let unitPrice = item.pcs_price
  let actualPCS = qty
  if (uom_id === 3) {
    unitPrice = item.box_price
    actualPCS = qty * item.pcs_per_box
  } else if (uom_id === 4) {
    unitPrice = item.crate_price
    actualPCS = qty * item.pcs_per_box * item.box_per_crate
  }
  const base        = unitPrice * qty
  const discountAmt = (base * (disc || 0)) / 100
  const taxableAmt  = base - discountAmt
  const gstAmt      = (taxableAmt * item.gst) / 100
  const cessAmt     = (taxableAmt * (item.cess_percent || 0)) / 100
  return {
    ...item,
    qty,
    uom_id,
    discount_percent: disc,
    amount:          taxableAmt + gstAmt + cessAmt,
    base_qty:        actualPCS,
    subtotal:        base,
    gst_amount:      gstAmt,
    cess_amount:     cessAmt,
    discount_amount: discountAmt,
  }
}

/* ================= PAGE ================= */
export default function CreatePurchaseOrderPage() {
  const navigate = useNavigate()
  const [vendors, setVendors]       = useState<Vendor[]>([])
  const [products, setProducts]     = useState<Product[]>([])
  const [vendorId, setVendorId]     = useState<number | null>(null)
  const [items, setItems]           = useState<POItem[]>([])
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    api.get("/vendors/").then(res => setVendors(res.data))
  }, [])

  useEffect(() => {
    if (!vendorId) { setProducts([]); setItems([]); return }
    api.get(`/purchase-orders/vendor/${vendorId}/products`).then(res => {
      setProducts(res.data)
      setItems([])
    })
  }, [vendorId])

  /* ── ITEM HANDLERS ── */
  const blankItem = (): POItem => ({
    pir_id: null, product_id: null, qty: 0, uom_id: 1,
    pcs_per_box: 1, box_per_crate: 1,
    pcs_price: 0, box_price: 0, crate_price: 0,
    gst: 0, discount_percent: 0, cess_percent: 0,
    amount: 0, base_qty: 0, subtotal: 0,
    gst_amount: 0, cess_amount: 0, discount_amount: 0,
  })

  const addItem = () => setItems(prev => [...prev, blankItem()])

  const onProductSelect = (index: number, productId: number) => {
    const product = products.find(p => p.product_id === productId)
    if (!product) return
    const alreadyExists = items.some((it, i) => i !== index && it.product_id === productId)
    if (alreadyExists) { alert("This product is already added."); return }
    const updated: POItem = {
      ...blankItem(),
      pir_id:        product.pir_id,
      product_id:    product.product_id,
      pcs_per_box:   product.pcs_per_box   || 1,
      box_per_crate: product.box_per_crate  || 1,
      pcs_price:     product.purchase_price,
      box_price:     product.purchase_price * (product.pcs_per_box   || 1),
      crate_price:   product.purchase_price * (product.pcs_per_box   || 1) * (product.box_per_crate || 1),
      gst:           product.gst,
      uom_id:        UOM_MAP[product.uom as keyof typeof UOM_MAP] || 1,
    }
    const copy = [...items]
    copy[index] = updated
    setItems(copy)
  }

  const updateItem = (index: number, qty: number, uom_id: number) => {
    setItems(prev => {
      const copy = [...prev]
      if (!copy[index].product_id) return copy
      copy[index] = calcItem(copy[index], qty, uom_id)
      return copy
    })
  }

  const updateDiscount = (index: number, discount_percent: number) => {
    setItems(prev => {
      const copy = [...prev]
      if (!copy[index].product_id) return copy
      copy[index] = calcItem(copy[index], copy[index].qty, copy[index].uom_id, discount_percent)
      return copy
    })
  }

  const removeItem = (index: number) => setItems(items.filter((_, i) => i !== index))

  const handleVendorChange = (newId: number | null) => {
    if (items.length > 0) {
      if (!confirm("Changing vendor will clear all line items. Continue?")) return
    }
    setVendorId(newId)
  }

  /* ── TOTALS ── */
  const grossAmount   = items.reduce((s, i) => s + i.subtotal, 0)
  const totalDiscount = items.reduce((s, i) => s + i.discount_amount, 0)
  const taxableTotal  = grossAmount - totalDiscount
  const totalGST      = items.reduce((s, i) => s + i.gst_amount, 0)
  const cgst          = totalGST / 2
  const sgst          = totalGST / 2
  const totalCess     = items.reduce((s, i) => s + i.cess_amount, 0)
  const grandTotal    = taxableTotal + totalGST + totalCess
  const totalBasePCS  = items.reduce((s, i) => s + i.base_qty, 0)
  const lineCount     = items.filter(i => i.product_id).length

  /* ── SUBMIT ── */
  const handleConfirmPO = async () => {
    if (!vendorId) { alert("Select a vendor"); return }
    for (const item of items) {
      if (!item.product_id || item.qty === 0) continue
      const p = products.find(x => x.product_id === item.product_id)
      if (p?.moq && item.qty < p.moq) {
        alert(`Qty for "${p.product_name}" is below MOQ of ${p.moq}`)
        return
      }
    }
    const payloadItems = items
      .filter(i => i.pir_id && i.product_id && i.qty > 0)
      .map(i => ({
        pir_id: i.pir_id,
        product_id: Number(i.product_id),
        qty: i.qty,
        uom_id: i.uom_id,
        discount_percent: i.discount_percent,
      }))
    if (payloadItems.length === 0) { alert("Add at least one valid product with qty > 0"); return }
    try {
      setSubmitting(true)
      await api.post("/purchase-orders/", { vendor_id: Number(vendorId), items: payloadItems })
      alert("✅ Purchase Order created")
      setVendorId(null)
      setItems([])
    } catch (err: any) {
      alert(err?.response?.data?.detail || "Failed to create purchase order")
    } finally {
      setSubmitting(false)
    }
  }

  const selectedVendor = vendors.find(v => v.id === vendorId)

  /* ================= UI ================= */
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        /* ── INDIGO-700 TOKEN: #4338ca ── */
        :root {
          --indigo: #4338ca;
          --indigo-light: #6366f1;
          --indigo-xlight: #e0e7ff;
          --indigo-bg: #eef2ff;
          --indigo-border: #c7d2fe;
          --indigo-dark: #3730a3;
        }

        .cpod-root {
          font-family: 'DM Sans', sans-serif;
          background: #f5f5f8;
          min-height: 100vh;
          padding: 36px 32px 64px;
          color: #1a1a2e;
        }
        /* ── NAV ── */
        .cpod-back {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          font-weight: 600;
          color: #888;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
          margin-bottom: 24px;
          letter-spacing: 0.02em;
          transition: color 0.15s;
        }
        .cpod-back:hover { color: var(--indigo); }
        .cpod-back-arrow { font-size: 15px; }
        /* ── PAGE HEADER ── */
        .cpod-page-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 16px;
        }
        .cpod-eyebrow {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--indigo);
          margin-bottom: 5px;
        }
        .cpod-title {
          font-size: 26px;
          font-weight: 700;
          letter-spacing: -0.6px;
          line-height: 1;
        }
        /* ── CARDS ── */
        .cpod-card {
          background: #fff;
          border: 1.5px solid #e0e0ef;
          border-radius: 14px;
          overflow: hidden;
          margin-bottom: 16px;
          box-shadow: 0 2px 8px rgba(67,56,202,0.06);
        }
        .cpod-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 13px 20px;
          border-bottom: 1px solid #ededf7;
          background: #f8f8fc;
        }
        .cpod-card-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #aaa;
        }
        /* ── VENDOR ── */
        .cpod-vendor-body { padding: 20px 22px; }
        .cpod-vendor-select-wrap { position: relative; max-width: 380px; }
        .cpod-vendor-select {
          width: 100%;
          appearance: none;
          border: 1.5px solid #d0d0e8;
          border-radius: 9px;
          padding: 11px 40px 11px 14px;
          font-size: 14px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 500;
          background: #f8f8fc;
          cursor: pointer;
          outline: none;
          transition: border-color 0.15s, background 0.15s;
          color: #1a1a2e;
        }
        .cpod-vendor-select:focus { border-color: var(--indigo); background: #fff; }
        .cpod-vendor-icon {
          position: absolute; right: 13px; top: 50%;
          transform: translateY(-50%);
          pointer-events: none; color: #aaa;
        }
        .cpod-vendor-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-top: 10px;
          background: var(--indigo-bg);
          color: var(--indigo);
          font-size: 12px;
          font-weight: 600;
          padding: 4px 12px;
          border-radius: 20px;
          border: 1px solid var(--indigo-border);
        }
        .cpod-vendor-badge-dot { width: 6px; height: 6px; background: var(--indigo); border-radius: 50%; }
        /* ── BUTTONS ── */
        .btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          border: none;
          border-radius: 9px;
          padding: 9px 18px;
          font-size: 13px;
          font-weight: 700;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer;
          transition: opacity 0.15s, transform 0.1s;
          letter-spacing: 0.01em;
        }
        .btn:hover  { opacity: 0.88; }
        .btn:active { transform: scale(0.97); }
        .btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
        .btn-add {
          background: var(--indigo); color: #fff;
          box-shadow: 0 2px 8px rgba(67,56,202,0.28);
        }
        .btn-confirm {
          background: #1a1a2e; color: #fff;
          box-shadow: 0 2px 10px rgba(0,0,0,0.15);
          padding: 12px 28px; font-size: 14px;
        }
        .btn-confirm:not(:disabled):hover { background: var(--indigo); opacity: 1; }
        /* ── TABLE ── */
        .cpod-table-wrap { overflow-x: auto; }
        .cpod-table { width: 100%; border-collapse: collapse; font-size: 13px; }
        .cpod-table thead th {
          background: #f8f8fc;
          padding: 9px 14px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #b0adc4;
          border-bottom: 1px solid #ededf7;
          white-space: nowrap;
          text-align: left;
        }
        .cpod-table thead th.r { text-align: right; }
        .cpod-table thead th.c { text-align: center; }
        .cpod-table tbody tr { border-bottom: 1px solid #f3f2f9; transition: background 0.1s; }
        .cpod-table tbody tr:last-child { border-bottom: none; }
        .cpod-table tbody tr:hover { background: #f9f9fd; }
        .cpod-table tbody td { padding: 10px 14px; vertical-align: middle; }
        /* ── CONTROLS ── */
        .cpod-product-select {
          width: 100%; min-width: 180px;
          appearance: none;
          border: 1.5px solid #d0d0e8;
          border-radius: 7px;
          padding: 7px 10px;
          font-size: 13px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 500;
          background: #fff;
          cursor: pointer; outline: none;
          color: #1a1a2e;
          transition: border-color 0.15s;
        }
        .cpod-product-select:focus { border-color: var(--indigo); }
        .cpod-product-select.empty { color: #bbb; }
        .cpod-uom-select {
          appearance: none;
          border: 1.5px solid #d0d0e8;
          border-radius: 7px;
          padding: 6px 10px;
          font-size: 12px;
          font-family: 'JetBrains Mono', monospace;
          font-weight: 700;
          background: #fff;
          cursor: pointer; outline: none;
          transition: border-color 0.15s, background 0.15s;
        }
        .cpod-uom-select.pcs   { background: var(--indigo-bg); color: var(--indigo); border-color: var(--indigo-border); }
        .cpod-uom-select.box   { background: #fff7e6; color: #b35d00; border-color: #f5dfa0; }
        .cpod-uom-select.crate { background: #f5eeff; color: #6e30b8; border-color: #d9bff5; }
        .cpod-qty-input {
          border: 1.5px solid #d0d0e8;
          border-radius: 7px;
          padding: 6px 8px; width: 68px;
          text-align: center;
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px; font-weight: 600;
          outline: none; background: #fff;
          transition: border-color 0.15s;
          color: #1a1a2e;
        }
        .cpod-qty-input:focus { border-color: var(--indigo); }

        /* ── DISCOUNT INPUT ── */
        .cpod-discount-wrap {
          position: relative;
          display: inline-flex;
          align-items: center;
        }
        .cpod-discount-input {
          border: 1.5px solid #d0d0e8;
          border-radius: 7px;
          padding: 6px 22px 6px 8px;
          width: 68px;
          text-align: center;
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px; font-weight: 600;
          outline: none; background: #fff;
          transition: border-color 0.15s, background 0.15s;
          color: #1a1a2e;
        }
        .cpod-discount-input:focus {
          border-color: #e53e3e;
          background: #fff5f5;
        }
        .cpod-discount-input:disabled {
          background: #f7f7f7;
          color: #ccc;
          cursor: not-allowed;
        }
        .cpod-discount-pct {
          position: absolute; right: 7px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px; font-weight: 700;
          color: #aaa; pointer-events: none;
        }
        .discount-amt {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px; color: #e53e3e;
          margin-top: 2px; display: block;
          font-weight: 600;
        }

        /* ── INLINE BADGES ── */
        .ratio-badge {
          display: inline-flex; align-items: center; justify-content: center;
          background: #f3f3f9; border: 1px solid #e0e0ef; border-radius: 6px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px; font-weight: 600; color: #888;
          padding: 3px 9px; min-width: 32px;
        }
        .ratio-badge.empty { color: #ccc; background: transparent; border-color: transparent; }
        .gst-tag {
          display: inline-block;
          background: #f3f3f9; border: 1px solid #e0e0ef; border-radius: 5px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px; color: #888; padding: 2px 6px; font-weight: 600;
        }
        .moq-tag {
          font-size: 10px; color: #b35d00; background: #fff7e6;
          border-radius: 4px; padding: 2px 5px; margin-top: 3px;
          display: inline-block; font-weight: 700;
        }
        .vendor-code {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px; color: #aaa;
          background: #f3f3f9; padding: 2px 6px; border-radius: 4px;
        }
        /* ── CELL STYLES ── */
        .price-cell {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px; color: #666; text-align: right;
        }
        .amount-cell {
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px; font-weight: 700; color: #1a1a2e; text-align: right;
        }
        .base-pcs-cell {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px; font-weight: 600; text-align: center;
        }
        .base-pcs-zero  { color: #ddd; }
        .base-pcs-pcs   { color: var(--indigo); }
        .base-pcs-box   { color: #b35d00; }
        .base-pcs-crate { color: #6e30b8; }
        .del-btn {
          background: none; border: none; cursor: pointer;
          color: #ddd; padding: 5px; border-radius: 6px;
          transition: color 0.15s, background 0.15s;
          display: flex; align-items: center;
        }
        .del-btn:hover { color: #e53e3e; background: #fff0f0; }
        /* ── EMPTY STATE ── */
        .empty-state { text-align: center; padding: 52px 20px; }
        .empty-state-text { font-size: 14px; font-weight: 500; color: #c0bdc8; margin-top: 14px; }
        .empty-state-sub  { font-size: 12px; margin-top: 5px; color: #d8d5df; }
        /* ── FOOTER ── */
        .cpod-footer-grid {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 24px;
          padding: 24px;
          align-items: start;
        }
        @media (max-width: 720px) {
          .cpod-footer-grid { grid-template-columns: 1fr; }
        }
        .cpod-stat-row { display: flex; gap: 28px; flex-wrap: wrap; margin-bottom: 14px; }
        .cpod-stat { display: flex; flex-direction: column; gap: 3px; }
        .cpod-stat-label {
          font-size: 9.5px; font-weight: 700;
          letter-spacing: 0.1em; text-transform: uppercase; color: #b0adc4;
        }
        .cpod-stat-value {
          font-family: 'JetBrains Mono', monospace;
          font-size: 20px; font-weight: 700;
          color: #1a1a2e; letter-spacing: -0.4px; line-height: 1;
        }
        .cpod-stat-value.indigo { color: var(--indigo); }
        .cpod-stat-unit { font-size: 11px; font-family: 'DM Sans', sans-serif; color: #bbb; }
        .cpod-footer-note { font-size: 11px; color: #c8c5cf; font-style: italic; }
        /* ── TOTALS BOX ── */
        .cpod-totals {
          min-width: 300px;
          background: #f8f8fc;
          border: 1.5px solid #e0e0ef;
          border-radius: 12px;
          overflow: hidden;
        }
        .cpod-totals-header {
          padding: 11px 20px;
          border-bottom: 1px solid #ededf7;
          background: #f3f3f9;
        }
        .cpod-totals-inner { padding: 18px 22px; }
        .totals-row {
          display: flex; align-items: center;
          justify-content: space-between;
          padding: 5px 0; font-size: 13px;
        }
        .totals-label { color: #777; font-weight: 500; }
        .totals-value {
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px; font-weight: 600; color: #1a1a2e;
        }
        .totals-value.red   { color: #c0392b; }
        .totals-value.muted { color: #c0bdc8; }
        .totals-divider { border: none; border-top: 1.5px solid #e0e0ef; margin: 10px 0; }
        .totals-grand {
          display: flex; align-items: center;
          justify-content: space-between; padding-top: 8px;
        }
        .totals-grand-label { font-size: 15px; font-weight: 700; color: #1a1a2e; }
        .totals-grand-value {
          font-family: 'JetBrains Mono', monospace;
          font-size: 22px; font-weight: 700;
          color: var(--indigo); letter-spacing: -0.5px;
        }
        /* ── CONFIRM ROW ── */
        .cpod-confirm-row {
          display: flex;
          justify-content: flex-end;
          padding: 0 24px 24px;
        }
        .dash { color: #d8d5df; }
      `}</style>
      <div className="cpod-root">
        {/* ── BACK ── */}
        <button className="cpod-back" onClick={() => navigate("/purchase-orders")}>
          <span className="cpod-back-arrow">←</span>
          Back to Purchase Orders
        </button>

        {/* ── PAGE HEADER ── */}
        <div className="cpod-page-header">
          <div>
            <div className="cpod-eyebrow">Procurement · New PO</div>
            <div className="cpod-title">Create Purchase Order</div>
          </div>
        </div>

        {/* ── VENDOR CARD ── */}
        <div className="cpod-card">
          <div className="cpod-card-header">
            <span className="cpod-card-label">Vendor Selection</span>
          </div>
          <div className="cpod-vendor-body">
            <div className="cpod-vendor-select-wrap">
              <select
                className="cpod-vendor-select"
                value={vendorId ?? ""}
                onChange={e => handleVendorChange(e.target.value ? Number(e.target.value) : null)}
              >
                <option value="">Select a vendor…</option>
                {vendors.map(v => (
                  <option key={v.id} value={v.id}>{v.name}</option>
                ))}
              </select>
              <span className="cpod-vendor-icon"><ChevronDown size={14} /></span>
            </div>
            {selectedVendor && (
              <div className="cpod-vendor-badge">
                <span className="cpod-vendor-badge-dot" />
                {selectedVendor.name}
              </div>
            )}
          </div>
        </div>

        {/* ── LINE ITEMS CARD ── */}
        <div className="cpod-card">
          <div className="cpod-card-header">
            <span className="cpod-card-label">
              Line Items · {lineCount} line{lineCount !== 1 ? "s" : ""}
            </span>
            <button className="btn btn-add" onClick={addItem} disabled={!vendorId}>
              <Plus size={14} /> Add Product
            </button>
          </div>
          <div className="cpod-table-wrap">
            <table className="cpod-table">
              <thead>
                <tr>
                  <th style={{ minWidth: 200 }}>Product</th>
                  <th className="c">Vendor Code</th>
                  <th className="c">PCS / BOX</th>
                  <th className="c">BOX / CRATE</th>
                  <th className="r">Unit Price</th>
                  <th className="c">UOM</th>
                  <th className="c">GST%</th>
                  <th className="c">Discount%</th>
                  <th className="c">Qty</th>
                  <th className="c">Base PCS</th>
                  <th className="r">Amount (Est.)</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, idx) => {
                  const p = products.find(x => x.product_id === item.product_id)
                  const displayPrice =
                    item.uom_id === 3 ? item.box_price
                    : item.uom_id === 4 ? item.crate_price
                    : item.pcs_price
                  const uomSelectClass =
                    item.uom_id === 3 ? "box"
                    : item.uom_id === 4 ? "crate"
                    : "pcs"
                  const basePcsClass =
                    !item.base_qty ? "base-pcs-zero"
                    : item.uom_id === 3 ? "base-pcs-box"
                    : item.uom_id === 4 ? "base-pcs-crate"
                    : "base-pcs-pcs"
                  return (
                    <tr key={idx}>
                      {/* Product */}
                      <td>
                        <select
                          className={`cpod-product-select${!item.product_id ? " empty" : ""}`}
                          value={item.product_id ?? ""}
                          onChange={e => onProductSelect(idx, Number(e.target.value))}
                        >
                          <option value="">Select product…</option>
                          {products.map(p => (
                            <option key={p.product_id} value={p.product_id}>{p.product_name}</option>
                          ))}
                        </select>
                      </td>
                      {/* Vendor Code */}
                      <td style={{ textAlign: "center" }}>
                        {p?.vendor_product_code
                          ? <span className="vendor-code">{p.vendor_product_code}</span>
                          : <span className="dash">—</span>}
                      </td>
                      {/* PCS/BOX */}
                      <td style={{ textAlign: "center" }}>
                        <span className={`ratio-badge${!item.product_id ? " empty" : ""}`}>
                          {item.product_id ? item.pcs_per_box : "—"}
                        </span>
                      </td>
                      {/* BOX/CRATE */}
                      <td style={{ textAlign: "center" }}>
                        <span className={`ratio-badge${!item.product_id ? " empty" : ""}`}>
                          {item.product_id ? item.box_per_crate : "—"}
                        </span>
                      </td>
                      {/* Unit Price */}
                      <td className="price-cell">
                        {item.product_id
                          ? `₹${displayPrice.toFixed(2)}`
                          : <span className="dash">—</span>}
                      </td>
                      {/* UOM */}
                      <td style={{ textAlign: "center" }}>
                        <select
                          className={`cpod-uom-select ${uomSelectClass}`}
                          value={item.uom_id}
                          onChange={e => updateItem(idx, item.qty, Number(e.target.value))}
                        >
                          <option value={1}>PCS</option>
                          <option value={3}>BOX</option>
                          <option value={4}>CRATE</option>
                        </select>
                      </td>
                      {/* GST */}
                      <td style={{ textAlign: "center" }}>
                        {item.product_id
                          ? <span className="gst-tag">{item.gst}%</span>
                          : <span className="dash">—</span>}
                      </td>
                      {/* Discount */}
                      <td style={{ textAlign: "center" }}>
                        <div className="cpod-discount-wrap">
                          <input
                            type="number"
                            min="0"
                            max="100"
                            step="0.1"
                            value={item.discount_percent || ""}
                            placeholder="0"
                            className="cpod-discount-input"
                            disabled={!item.product_id}
                            onChange={e => updateDiscount(idx, Math.min(100, Math.max(0, Number(e.target.value))))}
                          />
                          <span className="cpod-discount-pct">%</span>
                        </div>
                        {item.discount_amount > 0 && (
                          <span className="discount-amt">−₹{item.discount_amount.toFixed(2)}</span>
                        )}
                      </td>
                      {/* Qty */}
                      <td style={{ textAlign: "center" }}>
                        <input
                          type="number"
                          min="1"
                          value={item.qty || ""}
                          placeholder="0"
                          className="cpod-qty-input"
                          onChange={e => updateItem(idx, Number(e.target.value), item.uom_id)}
                        />
                        {p?.moq && p.moq > 1 && (
                          <div className="moq-tag">MOQ {p.moq}</div>
                        )}
                      </td>
                      {/* Base PCS */}
                      <td>
                        <span className={`base-pcs-cell ${basePcsClass}`}>
                          {item.product_id && item.base_qty > 0
                            ? `${item.base_qty} pcs`
                            : <span className="dash">—</span>}
                        </span>
                      </td>
                      {/* Amount */}
                      <td className="amount-cell">
                        {item.qty > 0
                          ? `₹${item.amount.toFixed(2)}`
                          : <span className="dash">—</span>}
                      </td>
                      {/* Delete */}
                      <td style={{ textAlign: "center" }}>
                        <button className="del-btn" onClick={() => removeItem(idx)}>
                          <Trash2 size={15} />
                        </button>
                      </td>
                    </tr>
                  )
                })}
                {items.length === 0 && (
                  <tr>
                    <td colSpan={12}>
                      <div className="empty-state">
                        <Package size={40} strokeWidth={1} color="#c7d2fe" />
                        <div className="empty-state-text">
                          {vendorId ? "No products added yet" : "Select a vendor to begin"}
                        </div>
                        <div className="empty-state-sub">
                          {vendorId
                            ? 'Click "Add Product" to add line items'
                            : "PIR products will load after vendor selection"}
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── FOOTER CARD ── */}
        <div className="cpod-card">
          <div className="cpod-footer-grid">
            {/* Left: quick stats */}
            <div>
              <div className="cpod-stat-row">
                <div className="cpod-stat">
                  <span className="cpod-stat-label">Est. Total</span>
                  <span className="cpod-stat-value indigo">₹{grandTotal.toFixed(2)}</span>
                </div>
                <div className="cpod-stat">
                  <span className="cpod-stat-label">Total Discount</span>
                  <span className="cpod-stat-value" style={{ color: totalDiscount > 0 ? "#c0392b" : "#ccc" }}>
                    {totalDiscount > 0 ? `−₹${totalDiscount.toFixed(2)}` : "₹0.00"}
                  </span>
                </div>
                <div className="cpod-stat">
                  <span className="cpod-stat-label">Total Base PCS</span>
                  <span className="cpod-stat-value">
                    {totalBasePCS}<span className="cpod-stat-unit"> pcs</span>
                  </span>
                </div>
                <div className="cpod-stat">
                  <span className="cpod-stat-label">Line Items</span>
                  <span className="cpod-stat-value">{lineCount}</span>
                </div>
              </div>
              <div className="cpod-footer-note">
                * Estimated total — final amount recalculated by backend from PIR.
              </div>
            </div>
            {/* Right: ERP totals breakdown */}
            <div className="cpod-totals">
              <div className="cpod-totals-header">
                <span className="cpod-card-label">Order Summary</span>
              </div>
              <div className="cpod-totals-inner">
                <div className="totals-row">
                  <span className="totals-label">Gross Amount</span>
                  <span className="totals-value">₹{grossAmount.toFixed(2)}</span>
                </div>
                <div className="totals-row">
                  <span className="totals-label">Total Discount</span>
                  <span className={`totals-value ${totalDiscount > 0 ? "red" : "muted"}`}>
                    {totalDiscount > 0 ? `− ₹${totalDiscount.toFixed(2)}` : "₹0.00"}
                  </span>
                </div>
                <div className="totals-row">
                  <span className="totals-label">CGST</span>
                  <span className="totals-value">₹{cgst.toFixed(2)}</span>
                </div>
                <div className="totals-row">
                  <span className="totals-label">SGST</span>
                  <span className="totals-value">₹{sgst.toFixed(2)}</span>
                </div>
                <div className="totals-row">
                  <span className="totals-label">IGST</span>
                  <span className="totals-value muted">₹0.00</span>
                </div>
                <div className="totals-row">
                  <span className="totals-label">Cess</span>
                  <span className="totals-value muted">₹{totalCess.toFixed(2)}</span>
                </div>
                <div className="totals-row">
                  <span className="totals-label">Promotional Discount</span>
                  <span className="totals-value muted">(−) 0 (0%)</span>
                </div>
                <div className="totals-row">
                  <span className="totals-label">Roundoff Adjustment</span>
                  <span className="totals-value muted">₹0.00</span>
                </div>
                <hr className="totals-divider" />
                <div className="totals-grand">
                  <span className="totals-grand-label">Net Amount</span>
                  <span className="totals-grand-value">₹{grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
          {/* Confirm button */}
          <div className="cpod-confirm-row">
            <button
              className="btn btn-confirm"
              onClick={handleConfirmPO}
              disabled={submitting || lineCount === 0}
            >
              <ShoppingCart size={16} />
              {submitting ? "Processing…" : "Confirm Purchase Order"}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}