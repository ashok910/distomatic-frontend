














"use client"

import { useEffect, useState } from "react"
import { api } from "../lib/api"
import toast from "react-hot-toast"

interface Beat {
  id: number
  beat_name: string
  beat_code: string
  beat_type: string
  status: string
}

export default function BeatMasterPage() {
  const [beats, setBeats] = useState<Beat[]>([])
  const [editingId, setEditingId] = useState<number | null>(null)

  const [beatName, setBeatName] = useState("")
  const [beatCode, setBeatCode] = useState("")
  const [beatType, setBeatType] = useState("NA")
  const [status, setStatus] = useState("ACTIVE")

  /* ================= LOAD ================= */
  useEffect(() => {
    loadBeats()
  }, [])

  const loadBeats = async () => {
    const res = await api.get("/beats/")
    setBeats(res.data || [])
  }

  /* ================= RESET ================= */
  const resetForm = () => {
    setEditingId(null)
    setBeatName("")
    setBeatCode("")
    setBeatType("NA")
    setStatus("ACTIVE")
  }

  /* ================= SUBMIT ================= */
  const submitBeat = async () => {
    if (!beatName.trim()) {
      toast.error("Beat Name is required")
      return
    }

    const payload = {
      beat_name: beatName,
      beat_code: beatCode,
      beat_type: beatType,
      status,
    }

    if (editingId) {
      await api.put(`/beats/${editingId}`, payload)
      toast.success("Beat updated")
    } else {
      await api.post("/beats/", payload)
      toast.success("Beat created")
    }

    await loadBeats()
    resetForm()
  }

  /* ================= EDIT ================= */
  const editBeat = (b: Beat) => {
    setEditingId(b.id)
    setBeatName(b.beat_name)
    setBeatCode(b.beat_code || "")
    setBeatType(b.beat_type || "NA")
    setStatus(b.status || "ACTIVE")
  }

  /* ================= DELETE ================= */
  const deleteBeat = async (id: number) => {
    if (!confirm("Delete this beat?")) return
    await api.delete(`/beats/${id}`)
    toast.success("Beat deleted")
    loadBeats()
  }

  return (
    <div className="p-6 space-y-8 bg-gray-50">
    <h1 className="text-3xl font-bold text-indigo-700">BEATS</h1>
      {/* ================= FORM ================= */}
      <div className="bg-white p-6 rounded shadow max-w-3xl">
        <h2 className="text-xl font-bold mb-6">
          {editingId ? "Edit Beat" : "Beat Master"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold mb-1">
              Beat Name <span className="text-red-500">*</span>
            </label>
            <input
              className="border p-2 w-full"
              value={beatName}
              onChange={e => setBeatName(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">
              Beat Code
            </label>
            <input
              className="border p-2 w-full"
              value={beatCode}
              onChange={e => setBeatCode(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">
              Beat Type
            </label>
            <select
              className="border p-2 w-full"
              value={beatType}
              onChange={e => setBeatType(e.target.value)}
            >
              <option value="NA">NA</option>
              <option value="URBAN">Urban</option>
              <option value="RURAL">Rural</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">
              Status
            </label>
            <select
              className="border p-2 w-full"
              value={status}
              onChange={e => setStatus(e.target.value)}
            >
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          </div>

        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={resetForm}
            className="px-4 py-2 bg-gray-300 rounded"
          >
            Cancel
          </button>

          <button
            onClick={submitBeat}
            className="px-5 py-2 bg-green-600 text-white rounded"
          >
            {editingId ? "Update" : "Submit"}
          </button>
        </div>
      </div>

      {/* ================= LIST ================= */}
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-bold mb-4">Beat List</h2>

        <table className="w-full text-sm border">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-2 text-left">ID</th>
              <th className="p-2 text-left">Beat Name</th>
              <th className="p-2 text-left">Beat Code</th>
              <th className="p-2 text-left">Type</th>
              <th className="p-2 text-left">Status</th>
              <th className="p-2 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {beats.map(b => (
              <tr key={b.id} className="border-t hover:bg-gray-50">
                <td className="p-2">{b.id}</td>
                <td className="p-2">{b.beat_name}</td>
                <td className="p-2">{b.beat_code}</td>
                <td className="p-2">{b.beat_type}</td>
                <td className="p-2">
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${
                      b.status === "ACTIVE"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {b.status}
                  </span>
                </td>
                <td className="p-2 text-center space-x-3">
                  <button
                    onClick={() => editBeat(b)}
                    className="text-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteBeat(b.id)}
                    className="text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  )
}
