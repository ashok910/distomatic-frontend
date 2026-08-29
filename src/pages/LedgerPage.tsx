


// // // import { useEffect, useState } from "react"
// // // import { api } from "../lib/api"

// // // export default function LedgerPage() {
// // //   const [accounts, setAccounts] = useState<any[]>([])
// // //   const [ledger, setLedger] = useState<any[]>([])
// // //   const [accountId, setAccountId] = useState("")
// // //   const [loading, setLoading] = useState(false)
// // //   const [error, setError] = useState("")

// // //   // ================= LOAD ACCOUNTS =================
// // //   useEffect(() => {
// // //     api
// // //       .get("/finance/accounts") // ✅ FIXED
// // //       .then(res => setAccounts(res.data))
// // //       .catch(() => setError("Failed to load accounts"))
// // //   }, [])

// // //   // ================= LOAD LEDGER =================
// // //   const loadLedger = async () => {
// // //     if (!accountId) {
// // //       setLedger([])
// // //       return
// // //     }

// // //     setLoading(true)
// // //     setError("")

// // //     try {
// // //       const res = await api.get(`/finance/ledger/${accountId}`)
// // //       setLedger(res.data || [])
// // //     } catch {
// // //       setError("Failed to load ledger")
// // //       setLedger([])
// // //     } finally {
// // //       setLoading(false)
// // //     }
// // //   }

// // //   // ✅ RESET BALANCE PER RENDER
// // //   let runningBalance = 0

// // //   return (
// // //     <div>
// // //       {/* <h1 className="text-2xl font-bold mb-4">Ledger</h1> */}
// // //       <h1 className="text-3xl font-bold text-indigo-700">Ledger</h1>

// // //       {/* ================= FILTER BAR ================= */}
// // //       <div className="flex gap-4 mb-6 items-center">
// // //         <select
// // //           className="border px-3 py-2 rounded w-72"
// // //           value={accountId}
// // //           onChange={e => setAccountId(e.target.value)}
// // //         >
// // //           <option value="">Select Account</option>
// // //           {accounts.map(a => (
// // //             <option key={a.id} value={a.id}>
// // //               {a.code} - {a.name}
// // //             </option>
// // //           ))}
// // //         </select>

// // //         <button
// // //           className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded"
// // //           onClick={loadLedger}
// // //         >
// // //           View
// // //         </button>
// // //       </div>

// // //       {/* ================= ERROR / LOADING ================= */}
// // //       {error && <p className="text-red-600 mb-4">{error}</p>}
// // //       {loading && <p className="mb-4">Loading ledger...</p>}

// // //       {/* ================= LEDGER TABLE ================= */}
// // //       <div className="bg-white rounded shadow overflow-hidden">
// // //         <table className="w-full border-collapse">
// // //           <thead className="bg-indigo-600 text-white">
// // //             <tr>
// // //               <th className="p-3 text-left">Date</th>
// // //               <th className="p-3 text-left">Reference</th>
// // //               <th className="p-3 text-left">Narration</th>
// // //               <th className="p-3 text-right">Debit</th>
// // //               <th className="p-3 text-right">Credit</th>
// // //               <th className="p-3 text-right">Balance</th>
// // //             </tr>
// // //           </thead>

// // //           <tbody>
// // //             {ledger.length === 0 && !loading && (
// // //               <tr>
// // //                 <td colSpan={6} className="p-6 text-center text-gray-500">
// // //                   No ledger entries
// // //                 </td>
// // //               </tr>
// // //             )}

// // //             {ledger.map(l => {
// // //               runningBalance += (l.debit || 0) - (l.credit || 0)

// // //               return (
// // //                 <tr key={l.id} className="border-t hover:bg-gray-50">
// // //                   <td className="p-3">
// // //                     {new Date(l.created_at).toLocaleDateString()}
// // //                   </td>

// // //                   <td className="p-3 font-medium">
// // //                     {l.reference_type}-{l.reference_id}
// // //                   </td>

// // //                   <td className="p-3">{l.narration}</td>

// // //                   <td className="p-3 text-right text-green-700">
// // //                     {l.debit > 0 ? l.debit.toFixed(2) : ""}
// // //                   </td>

// // //                   <td className="p-3 text-right text-red-700">
// // //                     {l.credit > 0 ? l.credit.toFixed(2) : ""}
// // //                   </td>

// // //                   <td className="p-3 text-right font-semibold">
// // //                     {runningBalance.toFixed(2)}
// // //                   </td>
// // //                 </tr>
// // //               )
// // //             })}
// // //           </tbody>
// // //         </table>
// // //       </div>
// // //     </div>
// // //   )
// // // }









// // import { useEffect, useState } from "react"
// // import { useSearchParams } from "react-router-dom"
// // import { api } from "../lib/api"

// // export default function LedgerPage() {
// //   const [searchParams] = useSearchParams()
// //   const [accounts, setAccounts] = useState<any[]>([])
// //   const [ledger, setLedger] = useState<any[]>([])
// //   const [accountId, setAccountId] = useState(searchParams.get("accountId") || "")
// //   const [loading, setLoading] = useState(false)
// //   const [error, setError] = useState("")

// //   const highlightRef = searchParams.get("ref") // e.g. "CREDIT_NOTE-12"

// //   useEffect(() => {
// //     api
// //       .get("/finance/accounts")
// //       .then(res => setAccounts(res.data))
// //       .catch(() => setError("Failed to load accounts"))
// //   }, [])

// //   const loadLedger = async (idOverride?: string) => {
// //     const id = idOverride ?? accountId
// //     if (!id) {
// //       setLedger([])
// //       return
// //     }
// //     setLoading(true)
// //     setError("")
// //     try {
// //       const res = await api.get(`/finance/ledger/${id}`)
// //       setLedger(res.data || [])
// //     } catch {
// //       setError("Failed to load ledger")
// //       setLedger([])
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   // Auto-load when arriving with ?accountId= in the URL
// //   useEffect(() => {
// //     const idFromUrl = searchParams.get("accountId")
// //     if (idFromUrl) {
// //       setAccountId(idFromUrl)
// //       loadLedger(idFromUrl)
// //     }
// //   }, [])

// //   let runningBalance = 0

// //   return (
// //     <div>
// //       <h1 className="text-3xl font-bold text-indigo-700">Ledger</h1>

// //       <div className="flex gap-4 mb-6 items-center">
// //         <select
// //           className="border px-3 py-2 rounded w-72"
// //           value={accountId}
// //           onChange={e => setAccountId(e.target.value)}
// //         >
// //           <option value="">Select Account</option>
// //           {accounts.map(a => (
// //             <option key={a.id} value={a.id}>
// //               {a.code} - {a.name}
// //             </option>
// //           ))}
// //         </select>

// //         <button
// //           className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded"
// //           onClick={() => loadLedger()}
// //         >
// //           View
// //         </button>
// //       </div>

// //       {error && <p className="text-red-600 mb-4">{error}</p>}
// //       {loading && <p className="mb-4">Loading ledger...</p>}

// //       <div className="bg-white rounded shadow overflow-hidden">
// //         <table className="w-full border-collapse">
// //           <thead className="bg-indigo-600 text-white">
// //             <tr>
// //               <th className="p-3 text-left">Date</th>
// //               <th className="p-3 text-left">Reference</th>
// //               <th className="p-3 text-left">Narration</th>
// //               <th className="p-3 text-right">Debit</th>
// //               <th className="p-3 text-right">Credit</th>
// //               <th className="p-3 text-right">Balance</th>
// //             </tr>
// //           </thead>
// //           <tbody>
// //             {ledger.length === 0 && !loading && (
// //               <tr>
// //                 <td colSpan={6} className="p-6 text-center text-gray-500">No ledger entries</td>
// //               </tr>
// //             )}
// //             {ledger.map(l => {
// //               runningBalance += (l.debit || 0) - (l.credit || 0)
// //               const rowRef = `${l.reference_type}-${l.reference_id}`
// //               const isHighlighted = highlightRef && rowRef === highlightRef
// //               return (
// //                 <tr key={l.id} className={`border-t hover:bg-gray-50 ${isHighlighted ? "bg-yellow-50" : ""}`}>
// //                   <td className="p-3">{new Date(l.created_at).toLocaleDateString()}</td>
// //                   <td className="p-3 font-medium">{rowRef}</td>
// //                   <td className="p-3">{l.narration}</td>
// //                   <td className="p-3 text-right text-green-700">{l.debit > 0 ? l.debit.toFixed(2) : ""}</td>
// //                   <td className="p-3 text-right text-red-700">{l.credit > 0 ? l.credit.toFixed(2) : ""}</td>
// //                   <td className="p-3 text-right font-semibold">{runningBalance.toFixed(2)}</td>
// //                 </tr>
// //               )
// //             })}
// //           </tbody>
// //         </table>
// //       </div>
// //     </div>
// //   )
// // }






// import { useEffect, useState } from "react"
// import { useSearchParams } from "react-router-dom"
// import { api } from "../lib/api"

// export default function LedgerPage() {
//   const [searchParams] = useSearchParams()
//   const [accounts, setAccounts] = useState<any[]>([])
//   const [ledger, setLedger] = useState<any[]>([])
//   const [accountId, setAccountId] = useState(searchParams.get("accountId") || "")
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState("")

//   const highlightRef = searchParams.get("ref") // e.g. "CREDIT_NOTE-12"

//   // ================= LOAD ACCOUNTS =================
//   useEffect(() => {
//     api
//       .get("/finance/accounts")
//       .then(res => setAccounts(res.data))
//       .catch(() => setError("Failed to load accounts"))
//   }, [])

//   // ================= LOAD LEDGER =================
//   const loadLedger = async (idOverride?: string) => {
//     const id = idOverride ?? accountId
//     if (!id) {
//       setLedger([])
//       return
//     }

//     setLoading(true)
//     setError("")

//     try {
//       const res = await api.get(`/finance/ledger/${id}`)
//       setLedger(res.data || [])
//     } catch {
//       setError("Failed to load ledger")
//       setLedger([])
//     } finally {
//       setLoading(false)
//     }
//   }

//   // ✅ Auto-load when arriving with ?accountId= in the URL (e.g. from Credit Notes page)
//   useEffect(() => {
//     const idFromUrl = searchParams.get("accountId")
//     if (idFromUrl) {
//       setAccountId(idFromUrl)
//       loadLedger(idFromUrl)
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [])

//   // ✅ RESET BALANCE PER RENDER
//   let runningBalance = 0

//   return (
//     <div>
//       <h1 className="text-3xl font-bold text-indigo-700">Ledger</h1>

//       {/* ================= FILTER BAR ================= */}
//       <div className="flex gap-4 mb-6 items-center mt-4">
//         <select
//           className="border px-3 py-2 rounded w-72"
//           value={accountId}
//           onChange={e => setAccountId(e.target.value)}
//         >
//           <option value="">Select Account</option>
//           {accounts.map(a => (
//             <option key={a.id} value={a.id}>
//               {a.code} - {a.name}
//             </option>
//           ))}
//         </select>

//         <button
//           className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded"
//           onClick={() => loadLedger()}
//         >
//           View
//         </button>
//       </div>

//       {/* ================= ERROR / LOADING ================= */}
//       {error && <p className="text-red-600 mb-4">{error}</p>}
//       {loading && <p className="mb-4">Loading ledger...</p>}

//       {/* ================= LEDGER TABLE ================= */}
//       <div className="bg-white rounded shadow overflow-hidden">
//         <table className="w-full border-collapse">
//           <thead className="bg-indigo-600 text-white">
//             <tr>
//               <th className="p-3 text-left">Date</th>
//               <th className="p-3 text-left">Reference</th>
//               <th className="p-3 text-left">Narration</th>
//               <th className="p-3 text-right">Debit</th>
//               <th className="p-3 text-right">Credit</th>
//               <th className="p-3 text-right">Balance</th>
//             </tr>
//           </thead>

//           <tbody>
//             {ledger.length === 0 && !loading && (
//               <tr>
//                 <td colSpan={6} className="p-6 text-center text-gray-500">
//                   No ledger entries
//                 </td>
//               </tr>
//             )}

//             {ledger.map(l => {
//               runningBalance += (l.debit || 0) - (l.credit || 0)
//               const rowRef = `${l.reference_type}-${l.reference_id}`
//               const isHighlighted = highlightRef && rowRef === highlightRef

//               return (
//                 <tr
//                   key={l.id}
//                   className={`border-t hover:bg-gray-50 ${isHighlighted ? "bg-yellow-50" : ""}`}
//                 >
//                   <td className="p-3">
//                     {new Date(l.created_at).toLocaleDateString()}
//                   </td>

//                   <td className="p-3 font-medium">
//                     {rowRef}
//                   </td>

//                   <td className="p-3">{l.narration}</td>

//                   <td className="p-3 text-right text-green-700">
//                     {l.debit > 0 ? l.debit.toFixed(2) : ""}
//                   </td>

//                   <td className="p-3 text-right text-red-700">
//                     {l.credit > 0 ? l.credit.toFixed(2) : ""}
//                   </td>

//                   <td className="p-3 text-right font-semibold">
//                     {runningBalance.toFixed(2)}
//                   </td>
//                 </tr>
//               )
//             })}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   )
// }









"use client"

import { useEffect, useMemo, useState } from "react"
import { useSearchParams } from "react-router-dom"
import {
  BookOpen,
  RefreshCw,
} from "lucide-react"
import { api } from "../lib/api"

interface Account {
  id: number
  code: string
  name: string
  is_active?: boolean
}

interface LedgerEntry {
  id: number
  account_id: number
  debit: number | string
  credit: number | string
  reference_type?: string
  reference_id?: number
  txn_id?: string
  narration?: string
  created_at: string
}

const formatMoney = (
  value: number | string | undefined,
) => {
  const amount = Number(value || 0)

  if (!Number.isFinite(amount)) {
    return "₹0.00"
  }

  return `₹${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

const formatDate = (
  value?: string,
) => {
  if (!value) return "-"

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return "-"
  }

  return date.toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    },
  )
}

const formatTime = (
  value?: string,
) => {
  if (!value) return ""

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return ""
  }

  return date.toLocaleTimeString(
    "en-IN",
    {
      hour: "2-digit",
      minute: "2-digit",
    },
  )
}

export default function LedgerPage() {
  const [searchParams] =
    useSearchParams()

  const [
    accounts,
    setAccounts,
  ] = useState<Account[]>([])

  const [
    ledger,
    setLedger,
  ] = useState<LedgerEntry[]>([])

  const [
    accountId,
    setAccountId,
  ] = useState(
    searchParams.get(
      "accountId",
    ) || "",
  )

  const [
    loading,
    setLoading,
  ] = useState(false)

  const [
    accountsLoading,
    setAccountsLoading,
  ] = useState(false)

  const [
    error,
    setError,
  ] = useState("")

  const highlightRef =
    searchParams.get("ref")

  // =====================================================
  // LOAD ACCOUNTS
  // =====================================================

  useEffect(() => {
    const loadAccounts =
      async () => {
        try {
          setAccountsLoading(
            true,
          )

          const res =
            await api.get(
              "/finance/accounts",
            )

          setAccounts(
            Array.isArray(
              res.data,
            )
              ? res.data
              : [],
          )
        } catch {
          setError(
            "Failed to load accounts",
          )
        } finally {
          setAccountsLoading(
            false,
          )
        }
      }

    loadAccounts()
  }, [])

  // =====================================================
  // LOAD LEDGER
  // =====================================================

  const loadLedger =
    async (
      idOverride?: string,
    ) => {
      const id =
        idOverride ??
        accountId

      if (!id) {
        setLedger([])
        return
      }

      try {
        setLoading(true)
        setError("")

        const res =
          await api.get(
            `/finance/ledger/${id}`,
          )

        setLedger(
          Array.isArray(
            res.data,
          )
            ? res.data
            : [],
        )
      } catch {
        setError(
          "Failed to load ledger",
        )

        setLedger([])
      } finally {
        setLoading(false)
      }
    }

  // =====================================================
  // AUTO LOAD FROM URL
  // =====================================================

  useEffect(() => {
    const idFromUrl =
      searchParams.get(
        "accountId",
      )

    if (idFromUrl) {
      setAccountId(
        idFromUrl,
      )

      loadLedger(
        idFromUrl,
      )
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // =====================================================
  // SELECTED ACCOUNT
  // =====================================================

  const selectedAccount =
    useMemo(() => {
      return accounts.find(
        account =>
          String(
            account.id,
          ) ===
          String(accountId),
      )
    }, [
      accounts,
      accountId,
    ])

  // =====================================================
  // TOTALS
  // =====================================================

  const totals =
    useMemo(() => {
      let debit = 0
      let credit = 0

      ledger.forEach(
        entry => {
          debit += Number(
            entry.debit || 0,
          )

          credit += Number(
            entry.credit || 0,
          )
        },
      )

      return {
        debit,
        credit,
        balance:
          debit - credit,
        count:
          ledger.length,
      }
    }, [ledger])

  // =====================================================
  // REFRESH
  // =====================================================

  const refresh =
    () => {
      if (accountId) {
        loadLedger(
          accountId,
        )
      }
    }

  // =====================================================
  // RUNNING BALANCE
  // =====================================================

  let runningBalance = 0

  // =====================================================
  // UI
  // =====================================================

  return (
    <div
      style={{
        minHeight:
          "100vh",
        background:
          "#f6f7fb",
        padding:
          "32px",
        fontFamily:
          "'DM Sans', sans-serif",
        color:
          "#181827",
      }}
    >
      {/* =================================================
          HEADER
      ================================================= */}

      <div
        style={{
          display:
            "flex",
          justifyContent:
            "space-between",
          alignItems:
            "flex-start",
          gap: 20,
          marginBottom:
            24,
          flexWrap:
            "wrap",
        }}
      >
        <div>
          <div
            style={{
              display:
                "flex",
              alignItems:
                "center",
              gap: 7,
              color:
                "#4338ca",
              fontSize: 11,
              fontWeight: 800,
              letterSpacing:
                "0.12em",
              textTransform:
                "uppercase",
              marginBottom:
                6,
            }}
          >
            <BookOpen
              size={15}
            />

            Finance · General Ledger
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            Ledger
          </h1>

          <p
            style={{
              margin:
                "6px 0 0",
              color:
                "#777789",
              fontSize: 13,
            }}
          >
            Account transaction
            history and balances
          </p>
        </div>

        <button
          onClick={
            refresh
          }
          disabled={
            !accountId ||
            loading
          }
          style={{
            display:
              "inline-flex",
            alignItems:
              "center",
            gap: 7,
            height: 38,
            padding:
              "0 14px",
            border:
              "1px solid #ddddeb",
            borderRadius:
              9,
            background:
              "#fff",
            color:
              "#333344",
            fontWeight: 700,
            fontSize: 12,
            cursor:
              !accountId ||
              loading
                ? "not-allowed"
                : "pointer",
            opacity:
              !accountId ||
              loading
                ? 0.55
                : 1,
          }}
        >
          <RefreshCw
            size={14}
          />

          Refresh
        </button>
      </div>

      {/* =================================================
          ACCOUNT FILTER
      ================================================= */}

      <div
        style={{
          background:
            "#fff",
          border:
            "1px solid #e3e3ee",
          borderRadius:
            12,
          padding:
            16,
          marginBottom:
            18,
        }}
      >
        <div
          style={{
            display:
              "flex",
            alignItems:
              "flex-end",
            gap: 12,
            flexWrap:
              "wrap",
          }}
        >
          <div
            style={{
              flex: 1,
              minWidth: 260,
            }}
          >
            <label
              style={{
                display:
                  "block",
                marginBottom:
                  6,
                fontSize: 11,
                fontWeight: 800,
                color:
                  "#686879",
                textTransform:
                  "uppercase",
                letterSpacing:
                  "0.06em",
              }}
            >
              Account
            </label>

            <select
              value={
                accountId
              }
              onChange={e =>
                setAccountId(
                  e.target
                    .value,
                )
              }
              disabled={
                accountsLoading
              }
              style={{
                width:
                  "100%",
                height: 40,
                border:
                  "1px solid #dcdcea",
                borderRadius:
                  8,
                padding:
                  "0 12px",
                background:
                  "#fff",
                fontSize: 13,
                outline:
                  "none",
              }}
            >
              <option value="">
                Select Account
              </option>

              {accounts.map(
                account => (
                  <option
                    key={
                      account.id
                    }
                    value={
                      account.id
                    }
                  >
                    {account.code}{" "}
                    -{" "}
                    {account.name}
                  </option>
                ),
              )}
            </select>
          </div>

          <button
            onClick={() =>
              loadLedger()
            }
            disabled={
              !accountId ||
              loading
            }
            style={{
              height: 40,
              padding:
                "0 20px",
              border:
                "none",
              borderRadius:
                8,
              background:
                "#4338ca",
              color:
                "#fff",
              fontWeight: 800,
              fontSize: 12,
              cursor:
                !accountId ||
                loading
                  ? "not-allowed"
                  : "pointer",
              opacity:
                !accountId ||
                loading
                  ? 0.55
                  : 1,
            }}
          >
            {loading
              ? "Loading..."
              : "View Ledger"}
          </button>
        </div>

        {selectedAccount && (
          <div
            style={{
              marginTop:
                12,
              paddingTop:
                12,
              borderTop:
                "1px solid #f0f0f5",
              fontSize: 12,
              color:
                "#777789",
            }}
          >
            Selected Account:{" "}
            <strong
              style={{
                color:
                  "#29293a",
              }}
            >
              {selectedAccount.code}{" "}
              -{" "}
              {selectedAccount.name}
            </strong>
          </div>
        )}
      </div>

      {/* =================================================
          ERROR
      ================================================= */}

      {error && (
        <div
          style={{
            padding:
              12,
            marginBottom:
              18,
            borderRadius:
              9,
            background:
              "#fff1f1",
            border:
              "1px solid #ffd7d7",
            color:
              "#b42318",
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          {error}
        </div>
      )}

      {/* =================================================
          SUMMARY
      ================================================= */}

      <div
        style={{
          display:
            "grid",
          gridTemplateColumns:
            "repeat(4, minmax(0, 1fr))",
          gap: 12,
          marginBottom:
            18,
        }}
      >
        <div
          style={{
            background:
              "#fff",
            border:
              "1px solid #e3e3ee",
            borderRadius:
              12,
            padding:
              16,
          }}
        >
          <div
            style={{
              fontSize: 10,
              color:
                "#7c7c8d",
              fontWeight: 800,
              textTransform:
                "uppercase",
              letterSpacing:
                "0.06em",
            }}
          >
            Total Debit
          </div>

          <div
            style={{
              marginTop:
                8,
              fontSize: 20,
              fontWeight: 800,
              color:
                "#16834b",
            }}
          >
            {formatMoney(
              totals.debit,
            )}
          </div>
        </div>

        <div
          style={{
            background:
              "#fff",
            border:
              "1px solid #e3e3ee",
            borderRadius:
              12,
            padding:
              16,
          }}
        >
          <div
            style={{
              fontSize: 10,
              color:
                "#7c7c8d",
              fontWeight: 800,
              textTransform:
                "uppercase",
              letterSpacing:
                "0.06em",
            }}
          >
            Total Credit
          </div>

          <div
            style={{
              marginTop:
                8,
              fontSize: 20,
              fontWeight: 800,
              color:
                "#c0392b",
            }}
          >
            {formatMoney(
              totals.credit,
            )}
          </div>
        </div>

        <div
          style={{
            background:
              "#fff",
            border:
              "1px solid #e3e3ee",
            borderRadius:
              12,
            padding:
              16,
          }}
        >
          <div
            style={{
              fontSize: 10,
              color:
                "#7c7c8d",
              fontWeight: 800,
              textTransform:
                "uppercase",
              letterSpacing:
                "0.06em",
            }}
          >
            Net Balance
          </div>

          <div
            style={{
              marginTop:
                8,
              fontSize: 20,
              fontWeight: 800,
            }}
          >
            {formatMoney(
              Math.abs(
                totals.balance,
              ),
            )}
          </div>

          <div
            style={{
              marginTop:
                3,
              fontSize: 10,
              color:
                "#8a8a9a",
            }}
          >
            {totals.balance >=
            0
              ? "Debit Balance"
              : "Credit Balance"}
          </div>
        </div>

        <div
          style={{
            background:
              "#fff",
            border:
              "1px solid #e3e3ee",
            borderRadius:
              12,
            padding:
              16,
          }}
        >
          <div
            style={{
              fontSize: 10,
              color:
                "#7c7c8d",
              fontWeight: 800,
              textTransform:
                "uppercase",
              letterSpacing:
                "0.06em",
            }}
          >
            Transactions
          </div>

          <div
            style={{
              marginTop:
                8,
              fontSize: 20,
              fontWeight: 800,
            }}
          >
            {totals.count}
          </div>

          <div
            style={{
              marginTop:
                3,
              fontSize: 10,
              color:
                "#8a8a9a",
            }}
          >
            Ledger Entries
          </div>
        </div>
      </div>

      {/* =================================================
          LEDGER
      ================================================= */}

      <div
        style={{
          background:
            "#fff",
          border:
            "1px solid #e3e3ee",
          borderRadius:
            12,
          overflow:
            "hidden",
        }}
      >
        <div
          style={{
            padding:
              "15px 18px",
            borderBottom:
              "1px solid #ededf4",
            display:
              "flex",
            justifyContent:
              "space-between",
            alignItems:
              "center",
          }}
        >
          <div>
            <div
              style={{
                fontSize:
                  15,
                fontWeight:
                  800,
              }}
            >
              Ledger Entries
            </div>

            {selectedAccount && (
              <div
                style={{
                  marginTop:
                    3,
                  fontSize:
                    11,
                  color:
                    "#858596",
                }}
              >
                {selectedAccount.code}{" "}
                ·{" "}
                {selectedAccount.name}
              </div>
            )}
          </div>

          {loading && (
            <span
              style={{
                fontSize:
                  11,
                color:
                  "#777789",
              }}
            >
              Loading...
            </span>
          )}
        </div>

        <div
          style={{
            overflowX:
              "auto",
          }}
        >
          <table
            style={{
              width:
                "100%",
              minWidth:
                950,
              borderCollapse:
                "collapse",
              fontSize:
                12.5,
            }}
          >
            <thead>
              <tr
                style={{
                  background:
                    "#4338ca",
                  color:
                    "#fff",
                }}
              >
                <th
                  style={{
                    padding:
                      "11px 14px",
                    textAlign:
                      "left",
                  }}
                >
                  Date
                </th>

                <th
                  style={{
                    padding:
                      "11px 14px",
                    textAlign:
                      "left",
                  }}
                >
                  Reference
                </th>

                <th
                  style={{
                    padding:
                      "11px 14px",
                    textAlign:
                      "left",
                  }}
                >
                  Narration
                </th>

                <th
                  style={{
                    padding:
                      "11px 14px",
                    textAlign:
                      "right",
                  }}
                >
                  Debit
                </th>

                <th
                  style={{
                    padding:
                      "11px 14px",
                    textAlign:
                      "right",
                  }}
                >
                  Credit
                </th>

                <th
                  style={{
                    padding:
                      "11px 14px",
                    textAlign:
                      "right",
                  }}
                >
                  Balance
                </th>
              </tr>
            </thead>

            <tbody>
              {ledger.length ===
                0 &&
                !loading && (
                  <tr>
                    <td
                      colSpan={
                        6
                      }
                      style={{
                        padding:
                          "50px 20px",
                        textAlign:
                          "center",
                        color:
                          "#8a8a9a",
                      }}
                    >
                      No ledger
                      entries found
                    </td>
                  </tr>
                )}

              {ledger.map(
                entry => {
                  const debit =
                    Number(
                      entry.debit ||
                        0,
                    )

                  const credit =
                    Number(
                      entry.credit ||
                        0,
                    )

                  runningBalance +=
                    debit -
                    credit

                  const rowRef =
                    `${entry.reference_type || "TRANSACTION"}-${entry.reference_id ?? ""}`

                  const highlighted =
                    !!highlightRef &&
                    rowRef ===
                      highlightRef

                  return (
                    <tr
                      key={
                        entry.id
                      }
                      style={{
                        borderBottom:
                          "1px solid #f0f0f5",
                        background:
                          highlighted
                            ? "#fffbea"
                            : "#fff",
                      }}
                    >
                      <td
                        style={{
                          padding:
                            "12px 14px",
                          whiteSpace:
                            "nowrap",
                        }}
                      >
                        <div
                          style={{
                            fontWeight:
                              700,
                          }}
                        >
                          {formatDate(
                            entry.created_at,
                          )}
                        </div>

                        <div
                          style={{
                            marginTop:
                              2,
                            fontSize:
                              10,
                            color:
                              "#9999a8",
                          }}
                        >
                          {formatTime(
                            entry.created_at,
                          )}
                        </div>
                      </td>

                      <td
                        style={{
                          padding:
                            "12px 14px",
                          whiteSpace:
                            "nowrap",
                        }}
                      >
                        <span
                          style={{
                            display:
                              "inline-block",
                            padding:
                              "5px 8px",
                            borderRadius:
                              6,
                            background:
                              highlighted
                                ? "#fef3c7"
                                : "#f1f1fb",
                            color:
                              "#4338ca",
                            fontSize:
                              10,
                            fontWeight:
                              800,
                          }}
                        >
                          {rowRef}
                        </span>
                      </td>

                      <td
                        style={{
                          padding:
                            "12px 14px",
                          minWidth:
                            280,
                        }}
                      >
                        <div
                          style={{
                            color:
                              "#444455",
                          }}
                        >
                          {entry.narration ||
                            "-"}
                        </div>

                        {entry.txn_id && (
                          <div
                            style={{
                              marginTop:
                                4,
                              fontSize:
                                10,
                              fontFamily:
                                "monospace",
                              color:
                                "#9999a8",
                            }}
                          >
                            {entry.txn_id}
                          </div>
                        )}
                      </td>

                      <td
                        style={{
                          padding:
                            "12px 14px",
                          textAlign:
                            "right",
                          fontFamily:
                            "monospace",
                          fontWeight:
                            debit >
                            0
                              ? 800
                              : 500,
                          color:
                            debit >
                            0
                              ? "#16834b"
                              : "#aaa",
                        }}
                      >
                        {debit >
                        0
                          ? formatMoney(
                              debit,
                            )
                          : "-"}
                      </td>

                      <td
                        style={{
                          padding:
                            "12px 14px",
                          textAlign:
                            "right",
                          fontFamily:
                            "monospace",
                          fontWeight:
                            credit >
                            0
                              ? 800
                              : 500,
                          color:
                            credit >
                            0
                              ? "#c0392b"
                              : "#aaa",
                        }}
                      >
                        {credit >
                        0
                          ? formatMoney(
                              credit,
                            )
                          : "-"}
                      </td>

                      <td
                        style={{
                          padding:
                            "12px 14px",
                          textAlign:
                            "right",
                          whiteSpace:
                            "nowrap",
                          fontFamily:
                            "monospace",
                          fontWeight:
                            800,
                        }}
                      >
                        {formatMoney(
                          Math.abs(
                            runningBalance,
                          ),
                        )}

                        <div
                          style={{
                            marginTop:
                              2,
                            fontFamily:
                              "'DM Sans', sans-serif",
                            fontSize:
                              9,
                            color:
                              "#9999a8",
                          }}
                        >
                          {runningBalance >=
                          0
                            ? "DR"
                            : "CR"}
                        </div>
                      </td>
                    </tr>
                  )
                },
              )}
            </tbody>

            {ledger.length >
              0 && (
              <tfoot>
                <tr
                  style={{
                    background:
                      "#f8f8fc",
                    borderTop:
                      "2px solid #e5e5ef",
                  }}
                >
                  <td
                    colSpan={
                      3
                    }
                    style={{
                      padding:
                        "13px 14px",
                      fontWeight:
                        800,
                    }}
                  >
                    Total
                  </td>

                  <td
                    style={{
                      padding:
                        "13px 14px",
                      textAlign:
                        "right",
                      fontFamily:
                        "monospace",
                      fontWeight:
                        800,
                      color:
                        "#16834b",
                    }}
                  >
                    {formatMoney(
                      totals.debit,
                    )}
                  </td>

                  <td
                    style={{
                      padding:
                        "13px 14px",
                      textAlign:
                        "right",
                      fontFamily:
                        "monospace",
                      fontWeight:
                        800,
                      color:
                        "#c0392b",
                    }}
                  >
                    {formatMoney(
                      totals.credit,
                    )}
                  </td>

                  <td
                    style={{
                      padding:
                        "13px 14px",
                      textAlign:
                        "right",
                      fontFamily:
                        "monospace",
                      fontWeight:
                        800,
                    }}
                  >
                    {formatMoney(
                      Math.abs(
                        totals.balance,
                      ),
                    )}
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>
    </div>
  )
}