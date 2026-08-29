

// "use client"

// import { useState } from "react"
// import { useNavigate, Link } from "react-router-dom"
// import { api } from "../lib/api"
// import { User, Mail, Lock } from "lucide-react"

// export default function SignupPage() {
//   const [name, setName] = useState("")
//   const [email, setEmail] = useState("")
//   const [password, setPassword] = useState("")
//   const [role, setRole] = useState("USER")
//   const [loading, setLoading] = useState(false)
//   const navigate = useNavigate()

//   const handleSignup = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setLoading(true)

//     try {
//       await api.post("/auth/register", {
//         name,
//         email,
//         password,
//         role,
//       })
//       navigate("/login")
//     } catch {
//       alert("Signup failed")
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <form
//         onSubmit={handleSignup}
//         className="bg-white w-full max-w-sm p-5 rounded-lg shadow-md space-y-3"
//       >
//         <h2 className="text-lg font-semibold text-center text-purple-700">
//           Create Account
//         </h2>

//         <Input
//           icon={<User size={14} />}
//           placeholder="Name"
//           value={name}
//           onChange={setName}
//         />

//         <Input
//           icon={<Mail size={14} />}
//           placeholder="Email"
//           value={email}
//           onChange={setEmail}
//         />

//         <Input
//           icon={<Lock size={14} />}
//           placeholder="Password"
//           type="password"
//           value={password}
//           onChange={setPassword}
//         />

//         <select
//           className="w-full h-9 text-sm px-2 border rounded-md"
//           value={role}
//           onChange={(e) => setRole(e.target.value)}
//         >
//           <option value="USER">User</option>
//           <option value="ADMIN">Admin</option>
//           <option value="SALES">Sales</option>
//         </select>

//         <button
//           type="submit"
//           className="w-full h-9 text-sm bg-purple-600 text-white rounded-md hover:bg-purple-700"
//           disabled={loading}
//         >
//           {loading ? "Creating..." : "Sign Up"}
//         </button>

//         <p className="text-xs text-center">
//           Already have an account?{" "}
//           <Link to="/login" className="text-purple-600">
//             Login
//           </Link>
//         </p>
//       </form>
//     </div>
//   )
// }

// /* Compact input */
// function Input({
//   icon,
//   placeholder,
//   value,
//   onChange,
//   type = "text",
// }: any) {
//   return (
//     <div className="relative">
//       <span className="absolute left-2 top-2.5 text-gray-400">
//         {icon}
//       </span>
//       <input
//         type={type}
//         placeholder={placeholder}
//         value={value}
//         onChange={(e) => onChange(e.target.value)}
//         className="w-full h-9 pl-7 pr-2 text-sm border rounded-md focus:outline-none focus:ring-1 focus:ring-purple-500"
//         required
//         // className = "w-k- full h-9 pl-3 pr-1 text-sm border roundede - m focuss:olint - none focsu:round lnsdnj"
//       />
//     </div>
//   )
// }


// THE ABOVE CODE IS BEFORE ROLE SPECIFICATION 



"use client"

import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { api } from "../lib/api"
import { User, Mail, Lock } from "lucide-react"

export default function SignupPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await api.post("/auth/register", {
        name,
        email,
        password,
      })

      alert("Account created successfully")
      navigate("/login")

    } catch (error: any) {
      alert(error?.response?.data?.detail || "Signup failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSignup}
        className="bg-white w-full max-w-sm p-5 rounded-lg shadow-md space-y-3"
      >
        <h2 className="text-lg font-semibold text-center text-purple-700">
          Create Account
        </h2>

        <Input
          icon={<User size={14} />}
          placeholder="Name"
          value={name}
          onChange={setName}
        />

        <Input
          icon={<Mail size={14} />}
          placeholder="Email"
          value={email}
          onChange={setEmail}
        />

        <Input
          icon={<Lock size={14} />}
          placeholder="Password"
          type="password"
          value={password}
          onChange={setPassword}
        />

        {/* 🔐 Role is automatically assigned as SALES_AGENT */}
        <div className="text-xs text-gray-500 text-center">
          Role: <b>Sales Agent (Auto Assigned)</b>
        </div>

        <button
          type="submit"
          className="w-full h-9 text-sm bg-purple-600 text-white rounded-md hover:bg-purple-700 transition"
          disabled={loading}
        >
          {loading ? "Creating..." : "Sign Up"}
        </button>

        <p className="text-xs text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-purple-600">
            Login
          </Link>
        </p>
      </form>
    </div>
  )
}

/* Compact input */
function Input({
  icon,
  placeholder,
  value,
  onChange,
  type = "text",
}: any) {
  return (
    <div className="relative">
      <span className="absolute left-2 top-2.5 text-gray-400">
        {icon}
      </span>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-9 pl-7 pr-2 text-sm border rounded-md focus:outline-none focus:ring-1 focus:ring-purple-500"
        required
      />
    </div>
  )
}
