"use client"

import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { api } from "../lib/api"


interface UOM {
  id: number
  uom_name: string
  uom_code: string
}


interface Material {

  id: number

  brand: string

  category_name: string

  category_type?: string

  sub_item_name?: string

  code: string

  product: string

  net_weight?: number

  gross_weight?: number

  hsn?: string

  shelf_life?: number

  shelf_life_deduction_days?: number

  pcs_per_box: number

  box_per_crate: number

  purchase_price: number

  selling_price: number

  mrp: number

  gst: number

  return_allow: boolean

  purchase_order_enable: boolean

  status: boolean

  base_uom?: UOM

  sales_uom?: UOM

  purchase_uom?: UOM
}


export default function MaterialDetailsPage() {

  const { id } = useParams()

  const navigate = useNavigate()

  const [material, setMaterial] =
    useState<Material | null>(null)

  const [loading, setLoading] =
    useState(true)

  const [error, setError] =
    useState("")


  /* =====================================================
     FETCH MATERIAL
  ===================================================== */

  useEffect(() => {

    fetchMaterial()

  }, [])


  const fetchMaterial = async () => {

    try {

      setLoading(true)

      const res = await api.get(
        `/materials/${id}`
      )

      setMaterial(res.data)

    } catch (err) {

      console.error(err)

      setError(
        "Failed to load material details"
      )

    } finally {

      setLoading(false)
    }
  }


  /* =====================================================
     LOADING
  ===================================================== */

  if (loading) {

    return (

      <div className="p-6 text-lg">

        Loading material details...

      </div>
    )
  }


  /* =====================================================
     ERROR
  ===================================================== */

  if (error || !material) {

    return (

      <div className="p-6 text-red-600">

        {error}

      </div>
    )
  }


  return (

    <div className="min-h-screen bg-gray-50 p-6">


      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold text-indigo-700">

          {material.product}

        </h1>

        <button
          onClick={() => navigate(-1)}
          className="border px-4 py-2 rounded hover:bg-gray-100"
        >

          ← Back

        </button>

      </div>


      {/* =====================================================
          DETAILS CARD
      ===================================================== */}

      <div className="bg-white rounded-xl shadow p-6 grid grid-cols-2 gap-6">


        {/* BASIC */}

        <Detail
          label="Brand"
          value={material.brand}
        />

        <Detail
          label="Category"
          value={material.category_name}
        />

        <Detail
          label="Category Type"
          value={material.category_type}
        />

        <Detail
          label="Sub Item"
          value={material.sub_item_name}
        />


        {/* IDENTIFICATION */}

        <Detail
          label="Material Code"
          value={material.code}
        />

        <Detail
          label="HSN Code"
          value={material.hsn}
        />


        {/* WEIGHT */}

        <Detail
          label="Net Weight"
          value={material.net_weight}
        />

        <Detail
          label="Gross Weight"
          value={material.gross_weight}
        />


        {/* UOM */}

        <Detail
          label="Base UOM"
          value={
            material.base_uom?.uom_name
          }
        />

        <Detail
          label="Sales UOM"
          value={
            material.sales_uom?.uom_name
          }
        />

        <Detail
          label="Purchase UOM"
          value={
            material.purchase_uom?.uom_name
          }
        />


        {/* PACKAGING */}

        <Detail
          label="PCS Per Box"
          value={material.pcs_per_box}
        />

        <Detail
          label="Box Per Crate"
          value={material.box_per_crate}
        />


        {/* LIVE PACKAGING */}

        <Detail
          label="1 BOX Equals"
          value={`${material.pcs_per_box} PCS`}
        />

        <Detail
          label="1 CTN Equals"
          value={
            `${material.box_per_crate * material.pcs_per_box} PCS`
          }
        />


        {/* SHELF LIFE */}

        <Detail
          label="Shelf Life (Days)"
          value={material.shelf_life}
        />

        <Detail
          label="Shelf Life Deduction"
          value={
            material.shelf_life_deduction_days
          }
        />


        {/* PRICING */}

        <Detail
          label="Purchase Price"
          value={`₹${material.purchase_price}`}
        />

        <Detail
          label="Selling Price"
          value={`₹${material.selling_price}`}
        />

        <Detail
          label="MRP"
          value={`₹${material.mrp}`}
        />

        <Detail
          label="GST %"
          value={`${material.gst}%`}
        />


        {/* FLAGS */}

        <Detail
          label="Return Allowed"
          value={
            material.return_allow
              ? "Yes"
              : "No"
          }
        />

        <Detail
          label="Purchase Order Enabled"
          value={
            material.purchase_order_enable
              ? "Yes"
              : "No"
          }
        />

        <Detail
          label="Status"
          value={
            material.status
              ? "Active"
              : "Inactive"
          }
        />

      </div>

    </div>
  )
}


/* =====================================================
   SMALL REUSABLE COMPONENT
===================================================== */

function Detail({
  label,
  value,
}: {
  label: string
  value: any
}) {

  return (

    <div>

      <p className="text-sm text-gray-500">

        {label}

      </p>

      <p className="font-medium text-gray-800">

        {value ?? "-"}

      </p>

    </div>
  )
}