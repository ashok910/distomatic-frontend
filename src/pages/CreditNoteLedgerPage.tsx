// "use client"

// import { useEffect, useState } from "react"
// import { useParams, useNavigate } from "react-router-dom"
// import { api } from "../lib/api"
// import { ArrowLeft } from "lucide-react"
// import toast from "react-hot-toast"

// interface LedgerEntry {
//   id: number
//   account: string
//   debit: number
//   credit: number
//   narration?: string
//   entry_date: string
// }

// const formatMoney = (v?: number) => (typeof v === "number" ? `₹${v.toFixed(2)}` : "₹0.00")
// const formatDateTime = (v?: string) => {
//   if (!v) return "-"
//   const d = new Date(v)
//   return isNaN(d.getTime()) ? "-" : d.toLocaleString("en-IN")
// }

// export default function CreditNoteLedgerPage() {
//   const { id } = useParams()
//   const navigate = useNavigate()
//   const [entries, setEntries] = useState<LedgerEntry[]>([])
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     loadData()
//   }, [id])

//   const loadData = async () => {
//     try {
//       setLoading(true)
//       const res = await api.get(`/finance/credit-notes/${id}/ledger`)
//       setEntries(res.data || [])
//     } catch (err: any) {
//       toast.error(err?.response?.data?.detail || "Failed to load ledger entries")
//     } finally {
//       setLoading(false)
//     }
//   }

//   const totalDebit = entries.reduce((s, e) => s + (e.debit || 0), 0)
//   const totalCredit = entries.reduce((s, e) => s + (e.credit || 0), 0)

//   if (loading) {
//     return <div style={{ padding: 40, fontFamily: "sans-serif" }}>Loading…</div>
//   }

//   return (
//     <div style={{ padding: "36px 32px", fontFamily: "'DM Sans', sans-serif" }}>
//       <button
//         onClick={() => navigate(`/finance/credit-notes/${id}`)}
//         style={{
//           display: "inline-flex", alignItems: "center", gap: 6,
//           background: "none", border: "none", cursor: "pointer",
//           color: "#4338ca", fontWeight: 700, fontSize: 13, marginBottom: 20,
//         }}
//       >
//         <ArrowLeft size={14} /> Back to Credit Note
//       </button>

//       <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>Ledger Entry</h1>

//       <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, background: "#fff", border: "1.5px solid #e0e0ef", borderRadius: 12, overflow: "hidden" }}>
//         <thead>
//           <tr style={{ background: "#4338ca", color: "#fff" }}>
//             <th style={{ textAlign: "left", padding: "10px 14px" }}>Account</th>
//             <th style={{ textAlign: "left", padding: "10px 14px" }}>Narration</th>
//             <th style={{ textAlign: "right", padding: "10px 14px" }}>Debit</th>
//             <th style={{ textAlign: "right", padding: "10px 14px" }}>Credit</th>
//             <th style={{ textAlign: "left", padding: "10px 14px" }}>Date</th>
//           </tr>
//         </thead>
//         <tbody>
//           {entries.map(e => (
//             <tr key={e.id} style={{ borderBottom: "1px solid #f3f2f9" }}>
//               <td style={{ padding: "10px 14px" }}>{e.account}</td>
//               <td style={{ padding: "10px 14px", color: "#888" }}>{e.narration || "-"}</td>
//               <td style={{ padding: "10px 14px", textAlign: "right", fontFamily: "monospace" }}>{e.debit ? formatMoney(e.debit) : "-"}</td>
//               <td style={{ padding: "10px 14px", textAlign: "right", fontFamily: "monospace" }}>{e.credit ? formatMoney(e.credit) : "-"}</td>
//               <td style={{ padding: "10px 14px" }}>{formatDateTime(e.entry_date)}</td>
//             </tr>
//           ))}
//           {entries.length === 0 && (
//             <tr>
//               <td colSpan={5} style={{ padding: 30, textAlign: "center", color: "#aaa" }}>No ledger entries found</td>
//             </tr>
//           )}
//         </tbody>
//         {entries.length > 0 && (
//           <tfoot>
//             <tr style={{ fontWeight: 700, background: "#f8f8fc" }}>
//               <td colSpan={2} style={{ padding: "10px 14px" }}>Total</td>
//               <td style={{ padding: "10px 14px", textAlign: "right", fontFamily: "monospace" }}>{formatMoney(totalDebit)}</td>
//               <td style={{ padding: "10px 14px", textAlign: "right", fontFamily: "monospace" }}>{formatMoney(totalCredit)}</td>
//               <td></td>
//             </tr>
//           </tfoot>
//         )}
//       </table>
//     </div>
//   )
// }






// v2

"use client"

import { useEffect, useState } from "react"
import {
  useParams,
  useNavigate,
} from "react-router-dom"
import { api } from "../lib/api"
import { ArrowLeft } from "lucide-react"
import toast from "react-hot-toast"

interface LedgerEntry {
  id: number
  account: string
  debit: number | string
  credit: number | string
  narration?: string
  entry_date: string
}

const formatMoney = (
  v?: number | string,
) => {
  const amount = Number(v)

  if (
    v === undefined ||
    v === null ||
    isNaN(amount)
  ) {
    return "₹0.00"
  }

  return `₹${amount.toFixed(2)}`
}

const formatDateTime = (
  v?: string,
) => {
  if (!v) return "-"

  const d = new Date(v)

  return isNaN(d.getTime())
    ? "-"
    : d.toLocaleString("en-IN")
}

export default function CreditNoteLedgerPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [entries, setEntries] =
    useState<LedgerEntry[]>([])

  const [loading, setLoading] =
    useState(true)

  useEffect(() => {
    loadData()
  }, [id])

  const loadData = async () => {
    try {
      setLoading(true)

      const res = await api.get(
        `/finance/credit-notes/${id}/ledger`,
      )

      setEntries(
        res.data || [],
      )
    } catch (err: any) {
      toast.error(
        err?.response?.data?.detail ||
          "Failed to load ledger entries",
      )
    } finally {
      setLoading(false)
    }
  }

  const totalDebit =
    entries.reduce(
      (s, e) =>
        s + Number(e.debit || 0),
      0,
    )

  const totalCredit =
    entries.reduce(
      (s, e) =>
        s + Number(e.credit || 0),
      0,
    )

  const isBalanced =
    Math.abs(
      totalDebit -
        totalCredit,
    ) < 0.01

  if (loading) {
    return (
      <div
        style={{
          padding: 40,
          fontFamily: "sans-serif",
        }}
      >
        Loading…
      </div>
    )
  }

  return (
    <div
      style={{
        padding: "36px 32px",
        fontFamily:
          "'DM Sans', sans-serif",
        background: "#f5f5f8",
        minHeight: "100vh",
      }}
    >

      <button
        onClick={() =>
          navigate(
            `/finance/credit-notes/${id}`,
          )
        }
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          background: "none",
          border: "none",
          cursor: "pointer",
          color: "#4338ca",
          fontWeight: 700,
          fontSize: 13,
          marginBottom: 20,
        }}
      >
        <ArrowLeft size={14} />
        Back to Credit Note
      </button>

      <div
        style={{
          display: "flex",
          justifyContent:
            "space-between",
          alignItems: "center",
          marginBottom: 20,
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 10,
              fontWeight: 700,
              letterSpacing:
                "0.14em",
              textTransform:
                "uppercase",
              color: "#4338ca",
            }}
          >
            Finance · Credit Note
          </div>

          <h1
            style={{
              fontSize: 22,
              fontWeight: 700,
              marginTop: 5,
            }}
          >
            Ledger Entry
          </h1>
        </div>

        <div
          style={{
            padding: "7px 12px",
            borderRadius: 20,
            fontSize: 12,
            fontWeight: 700,
            background: isBalanced
              ? "#e8f9ee"
              : "#fff0f0",
            color: isBalanced
              ? "#1a8a4a"
              : "#c0392b",
          }}
        >
          {isBalanced
            ? "Balanced"
            : "Not Balanced"}
        </div>
      </div>

      <div
        style={{
          background: "#fff",
          border:
            "1.5px solid #e0e0ef",
          borderRadius: 12,
          overflow: "hidden",
        }}
      >

        <div
          style={{
            overflowX: "auto",
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse:
                "collapse",
              fontSize: 13,
            }}
          >

            <thead>
              <tr
                style={{
                  background:
                    "#4338ca",
                  color: "#fff",
                }}
              >
                <th
                  style={{
                    textAlign: "left",
                    padding:
                      "10px 14px",
                  }}
                >
                  Account
                </th>

                <th
                  style={{
                    textAlign: "left",
                    padding:
                      "10px 14px",
                  }}
                >
                  Narration
                </th>

                <th
                  style={{
                    textAlign: "right",
                    padding:
                      "10px 14px",
                  }}
                >
                  Debit
                </th>

                <th
                  style={{
                    textAlign: "right",
                    padding:
                      "10px 14px",
                  }}
                >
                  Credit
                </th>

                <th
                  style={{
                    textAlign: "left",
                    padding:
                      "10px 14px",
                  }}
                >
                  Date
                </th>
              </tr>
            </thead>

            <tbody>

              {entries.map(e => (
                <tr
                  key={e.id}
                  style={{
                    borderBottom:
                      "1px solid #f3f2f9",
                  }}
                >

                  <td
                    style={{
                      padding:
                        "10px 14px",
                      fontWeight: 600,
                    }}
                  >
                    {e.account}
                  </td>

                  <td
                    style={{
                      padding:
                        "10px 14px",
                      color: "#888",
                    }}
                  >
                    {e.narration ||
                      "-"}
                  </td>

                  <td
                    style={{
                      padding:
                        "10px 14px",
                      textAlign:
                        "right",
                      fontFamily:
                        "monospace",
                    }}
                  >
                    {Number(
                      e.debit || 0,
                    ) > 0
                      ? formatMoney(
                          e.debit,
                        )
                      : "-"}
                  </td>

                  <td
                    style={{
                      padding:
                        "10px 14px",
                      textAlign:
                        "right",
                      fontFamily:
                        "monospace",
                    }}
                  >
                    {Number(
                      e.credit || 0,
                    ) > 0
                      ? formatMoney(
                          e.credit,
                        )
                      : "-"}
                  </td>

                  <td
                    style={{
                      padding:
                        "10px 14px",
                    }}
                  >
                    {formatDateTime(
                      e.entry_date,
                    )}
                  </td>

                </tr>
              ))}

              {entries.length ===
                0 && (
                <tr>
                  <td
                    colSpan={5}
                    style={{
                      padding: 30,
                      textAlign:
                        "center",
                      color: "#aaa",
                    }}
                  >
                    No ledger entries
                    found
                  </td>
                </tr>
              )}

            </tbody>

            {entries.length >
              0 && (
              <tfoot>
                <tr
                  style={{
                    fontWeight: 700,
                    background:
                      "#f8f8fc",
                  }}
                >

                  <td
                    colSpan={2}
                    style={{
                      padding:
                        "10px 14px",
                    }}
                  >
                    Total
                  </td>

                  <td
                    style={{
                      padding:
                        "10px 14px",
                      textAlign:
                        "right",
                      fontFamily:
                        "monospace",
                    }}
                  >
                    {formatMoney(
                      totalDebit,
                    )}
                  </td>

                  <td
                    style={{
                      padding:
                        "10px 14px",
                      textAlign:
                        "right",
                      fontFamily:
                        "monospace",
                    }}
                  >
                    {formatMoney(
                      totalCredit,
                    )}
                  </td>

                  <td />

                </tr>
              </tfoot>
            )}

          </table>
        </div>

      </div>
    </div>
  )
}