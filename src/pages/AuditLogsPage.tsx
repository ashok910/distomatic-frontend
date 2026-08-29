"use client"

import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

type Log = {
    role: string
    permission: string
    action: string
    changed_by: string
    user_role: string
    time: string
  }
export default function AuditLogsPage() {
  const [logs, setLogs] = useState<Log[]>([])
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("ALL")
  const [loading, setLoading] = useState(true)

  const navigate = useNavigate()

  // ✅ SCALABLE BASE URL
  const API_BASE =
    import.meta.env.VITE_API_URL || "http://127.0.0.1:8000"

  useEffect(() => {
    const token = localStorage.getItem("token")

    const fetchLogs = async () => {
      const res = await fetch(`${API_BASE}/roles/audit/logs`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      const data = await res.json()
      setLogs(data)
      setLoading(false)
    }

    fetchLogs()
  }, [])

  const filteredLogs = logs.filter((log) => {
    const matchSearch =
      log.permission.toLowerCase().includes(search.toLowerCase())

    const matchFilter =
      filter === "ALL" || log.action === filter

    return matchSearch && matchFilter
  })

  if (loading) return <div className="p-6">Loading logs...</div>

  return (
    <div className="p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Audit Logs</h1>

        <button
          onClick={() => navigate("/roles")}
          className="bg-gray-600 text-white px-4 py-2 rounded-lg"
        >
          ← Back
        </button>
      </div>

      {/* FILTERS */}
      <div className="flex gap-3 mb-4">

        <input
          placeholder="Search permission..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-60"
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="ALL">All</option>
          <option value="ADDED">Added</option>
          <option value="REMOVED">Removed</option>
        </select>

      </div>

      {/* TIMELINE STYLE */}
      <div className="space-y-3">

        {filteredLogs.map((log, i) => (
          <div
            key={i}
            className="bg-white shadow border rounded-xl p-4 flex justify-between items-center"
          >

            {/* <div>

              <div className="text-sm text-gray-500">
                Role ID: {log.role_id}
              </div>

              <div className="font-medium">
                {log.permission}
              </div>

              <div className="text-xs text-gray-400">
                User {log.changed_by}
              </div>

            </div> */}

            <div>

            {/* ROLE NAME */}
            <div className="text-sm text-gray-500">
                {log.role} Role
            </div>

            {/* PERMISSION */}
            <div className="font-medium text-gray-900">
                {log.permission}
            </div>

            {/* WHO CHANGED */}
            <div className="text-xs text-gray-400">
                Changed by: {log.changed_by} ({log.user_role})
            </div>

            </div>




            <div className="text-right">

              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  log.action === "ADDED"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {log.action}
              </span>

              <div className="text-xs text-gray-400 mt-1">
                {new Date(log.time).toLocaleString()}
              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  )
}