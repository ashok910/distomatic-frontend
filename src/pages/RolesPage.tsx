// "use client"

// import { useEffect, useState } from "react"
// import { useNavigate } from "react-router-dom"

// type Role = {
//   id: number
//   name: string
// }

// export default function RolesPage() {
//   const [roles, setRoles] = useState<Role[]>([])
//   const [permissions, setPermissions] = useState<string[]>([])
//   const [selectedRole, setSelectedRole] = useState<Role | null>(null)
//   const [rolePerms, setRolePerms] = useState<string[]>([])
//   const [loading, setLoading] = useState(true)

//   const [search, setSearch] = useState("")

//   const navigate = useNavigate()

//   const API_BASE =
//     import.meta.env.VITE_API_URL || "http://127.0.0.1:8000"

//   // =============================
//   // FETCH DATA
//   // =============================
//   useEffect(() => {
//     const token = localStorage.getItem("token")

//     const fetchData = async () => {
//       const [roleRes, permRes] = await Promise.all([
//         fetch(`${API_BASE}/roles/`, {
//           headers: { Authorization: `Bearer ${token}` },
//         }),
//         fetch(`${API_BASE}/permissions/`, {
//           headers: { Authorization: `Bearer ${token}` },
//         }),
//       ])

//       const rolesData = await roleRes.json()
//       const permData = await permRes.json()

//       setRoles(rolesData)
//       setPermissions(permData.map((p: any) => p.name))
//       setLoading(false)
//     }

//     fetchData()
//   }, [])

//   // =============================
//   // LOAD ROLE PERMISSIONS
//   // =============================
//   const loadRolePermissions = async (role: Role) => {
//     const token = localStorage.getItem("token")

//     const res = await fetch(
//       `${API_BASE}/roles/${role.id}/permissions`,
//       {
//         headers: { Authorization: `Bearer ${token}` },
//       }
//     )

//     const data = await res.json()

//     setSelectedRole(role)
//     setRolePerms(data)
//   }

//   // =============================
//   // TOGGLE PERMISSION
//   // =============================
//   const togglePermission = (perm: string) => {
//     setRolePerms((prev) =>
//       prev.includes(perm)
//         ? prev.filter((p) => p !== perm)
//         : [...prev, perm]
//     )
//   }

//   // =============================
//   // SAVE
//   // =============================
//   const savePermissions = async () => {
//     if (!selectedRole) return

//     const token = localStorage.getItem("token")

//     await fetch(`${API_BASE}/roles/${selectedRole.id}/permissions`, {
//       method: "PUT",
//       headers: {
//         Authorization: `Bearer ${token}`,
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(rolePerms),
//     })

//     alert("✅ Saved")
//   }

//   // =============================
//   // GROUP PERMISSIONS
//   // =============================
//   const groupPermissions = () => {
//     const groups: any = {}

//     permissions.forEach((perm) => {
//       const key = perm.split("_")[1] || "GENERAL"

//       if (!groups[key]) groups[key] = []
//       groups[key].push(perm)
//     })

//     return groups
//   }

//   const grouped = groupPermissions()

//   if (loading) return <div className="p-6">Loading...</div>

//   return (
//     <div className="p-6">

//       {/* HEADER */}
//       <div className="flex justify-between mb-6">
//         <h1 className="text-2xl font-semibold">Role Management</h1>

//         <button
//           onClick={() => navigate("/users")}
//           className="bg-gray-600 text-white px-4 py-2 rounded-lg"
//         >
//           ← Back
//         </button>
//       </div>

//       <div className="grid grid-cols-3 gap-6">

//         {/* ROLES LIST */}
//         <div className="bg-white rounded-xl shadow border">
//           <div className="p-4 border-b font-semibold">Roles</div>

//           {roles.map((role) => (
//             <div
//               key={role.id}
//               onClick={() => loadRolePermissions(role)}
//               className={`p-3 cursor-pointer border-b hover:bg-gray-50 ${
//                 selectedRole?.id === role.id
//                   ? "bg-indigo-50"
//                   : ""
//               }`}
//             >
//               {role.name}
//             </div>
//           ))}
//         </div>

//         {/* PERMISSIONS PANEL */}
//         <div className="col-span-2 bg-white rounded-xl shadow border">

//           <div className="p-4 border-b flex justify-between items-center">
//             <span className="font-semibold">
//               {selectedRole
//                 ? `${selectedRole.name} Permissions`
//                 : "Select Role"}
//             </span>

//             {selectedRole && (
//               <button
//                 onClick={savePermissions}
//                 className="bg-indigo-600 text-white px-3 py-1 rounded"
//               >
//                 Save
//               </button>
//             )}
//           </div>

//           {/* SEARCH */}
//           <div className="p-4">
//             <input
//               placeholder="Search permissions..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="w-full border p-2 rounded mb-4"
//             />

//             {selectedRole &&
//               Object.keys(grouped).map((group) => (
//                 <div key={group} className="mb-4">

//                   <h3 className="text-sm font-semibold text-gray-600 mb-2">
//                     {group}
//                   </h3>

//                   <div className="grid grid-cols-2 gap-2">

//                     {grouped[group]
//                       .filter((p: string) =>
//                         p.toLowerCase().includes(search.toLowerCase())
//                       )
//                       .map((perm: string) => (
//                         <div
//                           key={perm}
//                           className="flex justify-between items-center border p-2 rounded"
//                         >
//                           <span className="text-sm">{perm}</span>

//                           {/* TOGGLE SWITCH */}
//                           <div
//                             onClick={() => togglePermission(perm)}
//                             className={`w-10 h-5 flex items-center rounded-full p-1 cursor-pointer ${
//                               rolePerms.includes(perm)
//                                 ? "bg-indigo-600"
//                                 : "bg-gray-300"
//                             }`}
//                           >
//                             <div
//                               className={`bg-white w-4 h-4 rounded-full shadow transform ${
//                                 rolePerms.includes(perm)
//                                   ? "translate-x-5"
//                                   : ""
//                               }`}
//                             />
//                           </div>

//                         </div>
//                       ))}
//                   </div>

//                 </div>
//               ))}

//           </div>
//         </div>

//       </div>
//     </div>
//   )
// }





"use client"

import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

type Role = {
  id: number
  name: string
}

export default function RolesPage() {
  const [roles, setRoles] = useState<Role[]>([])
  const [permissions, setPermissions] = useState<string[]>([])
  const [selectedRole, setSelectedRole] = useState<Role | null>(null)
  const [rolePerms, setRolePerms] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // CREATE ROLE
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newRoleName, setNewRoleName] = useState("")
  const [newPerms, setNewPerms] = useState<string[]>([])

  // SEARCH
  const [search, setSearch] = useState("")

  const navigate = useNavigate()

  const API_BASE =
    import.meta.env.VITE_API_URL || "http://127.0.0.1:8000"

  // =============================
  // FETCH DATA
  // =============================
  useEffect(() => {
    const token = localStorage.getItem("token")

    const fetchData = async () => {
      const [roleRes, permRes] = await Promise.all([
        fetch(`${API_BASE}/roles/`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch(`${API_BASE}/permissions/`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ])

      const rolesData = await roleRes.json()
      const permData = await permRes.json()

      setRoles(rolesData)
      setPermissions(permData.map((p: any) => p.name))
      setLoading(false)
    }

    fetchData()
  }, [])

  // =============================
  // LOAD ROLE PERMISSIONS
  // =============================
  const loadRolePermissions = async (role: Role) => {
    const token = localStorage.getItem("token")

    const res = await fetch(
      `${API_BASE}/roles/${role.id}/permissions`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    )

    const data = await res.json()

    setSelectedRole(role)
    setRolePerms(data)
  }

  // =============================
  // TOGGLE PERMISSION
  // =============================
  const togglePermission = (perm: string) => {
    setRolePerms((prev) =>
      prev.includes(perm)
        ? prev.filter((p) => p !== perm)
        : [...prev, perm]
    )
  }

  // =============================
  // SAVE PERMISSIONS
  // =============================
  const savePermissions = async () => {
    if (!selectedRole) return

    const token = localStorage.getItem("token")

    await fetch(`${API_BASE}/roles/${selectedRole.id}/permissions`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(rolePerms),
    })

    alert("✅ Permissions updated")
  }

  // =============================
  // CREATE ROLE
  // =============================
  const toggleNewPerm = (perm: string) => {
    setNewPerms((prev) =>
      prev.includes(perm)
        ? prev.filter((p) => p !== perm)
        : [...prev, perm]
    )
  }

  const createRole = async () => {
    const token = localStorage.getItem("token")

    if (!newRoleName) {
      alert("Enter role name")
      return
    }

    const res = await fetch(
      `${API_BASE}/roles/create-with-permissions?name=${newRoleName}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newPerms),
      }
    )

    if (!res.ok) {
      alert("Failed to create role")
      return
    }

    const newRole = await res.json()

    setRoles((prev) => [...prev, newRole])

    setShowCreateModal(false)
    setNewRoleName("")
    setNewPerms([])
  }

  // =============================
  // DELETE ROLE (SAFE)
  // =============================
  const deleteRole = async (role: Role) => {
    if (role.name === "OWNER") {
      alert("❌ Cannot delete OWNER role")
      return
    }

    if (!window.confirm(`Delete role "${role.name}"?`)) return

    const token = localStorage.getItem("token")

    const res = await fetch(`${API_BASE}/roles/${role.id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    })

    if (!res.ok) {
      alert("❌ Failed to delete")
      return
    }

    setRoles((prev) => prev.filter((r) => r.id !== role.id))

    if (selectedRole?.id === role.id) {
      setSelectedRole(null)
    }
  }

  // =============================
  // GROUP PERMISSIONS
  // =============================
  const groupedPermissions = () => {
    const groups: any = {}

    permissions.forEach((perm) => {
      const key = perm.split("_")[1] || "GENERAL"
      if (!groups[key]) groups[key] = []
      groups[key].push(perm)
    })

    return groups
  }

  const grouped = groupedPermissions()

  if (loading) return <div className="p-6">Loading...</div>

  return (
    <div className="p-6">

      {/* HEADER */}
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-semibold">Role Management</h1>

        <div className="flex gap-3">
          <button
            onClick={() => navigate("/users")}
            className="bg-gray-600 text-white px-4 py-2 rounded-lg"
          >
            ← Back
          </button>

          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
          >
            + New Role
          </button>
          <button
              onClick={() => navigate("/audit-logs")}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg"
            >
              View Logs
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">

        {/* ROLES LIST */}
        <div className="bg-white rounded-xl shadow border">
          <div className="p-4 font-semibold border-b">Roles</div>

          {roles.map((role) => (
            <div
              key={role.id}
              className={`p-3 border-b flex justify-between items-center cursor-pointer ${
                selectedRole?.id === role.id ? "bg-indigo-50" : ""
              }`}
            >
              <span onClick={() => loadRolePermissions(role)}>
                {role.name}
              </span>

              <button
                onClick={() => deleteRole(role)}
                className="text-red-500 text-xs"
              >
                Delete
              </button>
            </div>
          ))}
        </div>

        {/* PERMISSIONS */}
        <div className="col-span-2 bg-white rounded-xl shadow border">

          <div className="p-4 border-b flex justify-between">
            <span>
              {selectedRole
                ? `${selectedRole.name} Permissions`
                : "Select Role"}
            </span>

            {selectedRole && (
              <button
                onClick={savePermissions}
                className="bg-indigo-600 text-white px-3 py-1 rounded"
              >
                Save
              </button>
            )}
          </div>

          <div className="p-4">
            <input
              placeholder="Search permissions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border p-2 rounded mb-4"
            />

            {selectedRole &&
              Object.keys(grouped).map((group) => (
                <div key={group} className="mb-4">

                  <h3 className="text-sm font-semibold text-gray-600 mb-2">
                    {group}
                  </h3>

                  <div className="grid grid-cols-2 gap-2">
                    {grouped[group]
                      .filter((p: string) =>
                        p.toLowerCase().includes(search.toLowerCase())
                      )
                      .map((perm: string) => (
                        <div
                          key={perm}
                          className="flex justify-between items-center border p-2 rounded"
                        >
                          <span>{perm}</span>

                          <div
                            onClick={() => togglePermission(perm)}
                            className={`w-10 h-5 flex items-center rounded-full p-1 cursor-pointer ${
                              rolePerms.includes(perm)
                                ? "bg-indigo-600"
                                : "bg-gray-300"
                            }`}
                          >
                            <div
                              className={`bg-white w-4 h-4 rounded-full ${
                                rolePerms.includes(perm)
                                  ? "translate-x-5"
                                  : ""
                              }`}
                            />
                          </div>

                        </div>
                      ))}
                  </div>

                </div>
              ))}
          </div>

        </div>
      </div>

      {/* CREATE ROLE MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl w-[500px]">

            <h2 className="mb-4 font-semibold">Create Role</h2>

            <input
              placeholder="Role Name"
              value={newRoleName}
              onChange={(e) => setNewRoleName(e.target.value)}
              className="w-full mb-4 border p-2 rounded"
            />

            {/* <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto">
              {permissions.map((perm) => (
                <div
                  key={perm}
                  onClick={() => toggleNewPerm(perm)}
                  className={`p-2 border cursor-pointer ${
                    newPerms.includes(perm)
                      ? "bg-indigo-600 text-white"
                      : ""
                  }`}
                >
                  {perm}
                </div>
              ))}
            </div> */}
            <div className="max-h-64 overflow-y-auto space-y-2">

            {permissions.map((perm) => (
              <div
                key={perm}
                className="flex justify-between items-center border p-2 rounded"
              >
                <span className="text-sm">{perm}</span>

                {/* TOGGLE SWITCH */}
                <div
                  onClick={() => toggleNewPerm(perm)}
                  className={`w-10 h-5 flex items-center rounded-full p-1 cursor-pointer ${
                    newPerms.includes(perm)
                      ? "bg-indigo-600"
                      : "bg-gray-300"
                  }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow transform ${
                      newPerms.includes(perm)
                        ? "translate-x-5"
                        : ""
                    }`}
                  />
                </div>
              </div>
            ))}

            </div>

            <button
              onClick={createRole}
              className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded w-full"
            >
              Create Role
            </button>

            

          </div>
        </div>
      )}

    </div>
  )
}