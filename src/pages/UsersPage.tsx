

"use client"

import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

type User = {
  id: number
  name: string
  email: string
  role: string
  created_at: string
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [roles, setRoles] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // USER MODAL
  const [showUserModal, setShowUserModal] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [newRole, setNewRole] = useState("SALES_AGENT")

  const navigate = useNavigate()

  const API_BASE =
    import.meta.env.VITE_API_URL || "http://127.0.0.1:8000"

  useEffect(() => {
    const token = localStorage.getItem("token")

    const fetchData = async () => {
      try {
        const [userRes, roleRes] = await Promise.all([
          fetch(`${API_BASE}/users/`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch(`${API_BASE}/roles/`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ])

        const usersData = await userRes.json()
        const rolesData = await roleRes.json()

        setUsers(usersData)
        setRoles(rolesData.map((r: any) => r.name))
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  // =============================
  // ROLE CHANGE
  // =============================
  const handleRoleChange = async (
    userId: number,
    oldRole: string,
    newRole: string
  ) => {
    if (oldRole === newRole) return

    if (!window.confirm(`Change ${oldRole} → ${newRole}?`)) return

    const token = localStorage.getItem("token")

    await fetch(
      `${API_BASE}/users/${userId}/role?new_role=${newRole}`,
      {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
      }
    )

    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId ? { ...u, role: newRole } : u
      )
    )
  }

  // =============================
  // CREATE USER
  // =============================
  const createUser = async () => {
    const token = localStorage.getItem("token")

    if (!name || !email || !password) {
      alert("Fill all fields")
      return
    }

    const res = await fetch(`${API_BASE}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name,
        email,
        password,
        role: newRole,
      }),
    })

    const data = await res.json()

    setUsers((prev) => [...prev, data.user])

    setShowUserModal(false)
    setName("")
    setEmail("")
    setPassword("")
  }

  if (loading) return <div className="p-6">Loading...</div>

  return (
    <div className="p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        {/* <h1 className="text-2xl font-semibold"></h1> */}
        <h1 className="text-3xl font-bold text-indigo-700">User Management</h1>

        <div className="flex gap-3">
          <button
            onClick={() => setShowUserModal(true)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            + New User
          </button>

          <button
            onClick={() => navigate("/roles")}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
          >
            Manage Roles →
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow border overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
          <div className="grid grid-cols-5 p-4 text-sm font-medium">
            <span>Name</span>
            <span>Email</span>
            <span>Role</span>
            <span>Created</span>
            <span>Action</span>
          </div>
        </div>

        {users.map((u) => (
          <div
            key={u.id}
            className="grid grid-cols-5 p-4 border-b items-center"
          >
            <span>{u.name}</span>
            <span>{u.email}</span>

            <span className="font-medium text-indigo-600">
              {u.role}
            </span>

            <span>
              {new Date(u.created_at).toLocaleDateString()}
            </span>

            <select
              value={u.role}
              onChange={(e) =>
                handleRoleChange(u.id, u.role, e.target.value)
              }
              className="border rounded px-2 py-1"
            >
              {roles.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </div>
        ))}
      </div>

      {/* USER MODAL */}
      {showUserModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-96">

            <h2 className="mb-4 font-semibold">Create User</h2>

            <input
              placeholder="Name"
              value={name}
              onChange={(e)=>setName(e.target.value)}
              className="w-full mb-2 border p-2 rounded"
            />

            <input
              placeholder="Email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              className="w-full mb-2 border p-2 rounded"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              className="w-full mb-2 border p-2 rounded"
            />

            <select
              value={newRole}
              onChange={(e)=>setNewRole(e.target.value)}
              className="w-full mb-3 border p-2 rounded"
            >
              {roles.map((r)=> <option key={r}>{r}</option>)}
            </select>
        



            <button
              onClick={createUser}
              className="bg-green-600 text-white px-4 py-2 rounded w-full"
            >
              Create
            </button>

          </div>
        </div>
      )}

    </div>
  )
}