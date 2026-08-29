// // // v1


// // "use client"

// // import { useState } from "react"
// // import { useNavigate, Link } from "react-router-dom"
// // import { api } from "../lib/api"
// // import { Mail, Lock } from "lucide-react"

// // export default function LoginPage() {
// //   const [email, setEmail] = useState("")
// //   const [password, setPassword] = useState("")
// //   const [loading, setLoading] = useState(false)
// //   const navigate = useNavigate()

// //   const handleLogin = async (e: React.FormEvent) => {
// //     e.preventDefault()
// //     setLoading(true)

// //     try {
// //       const response = await api.post("/auth/login", {
// //         email,
// //         password,
// //       })

// //       // ✅ Save JWT token
// //       localStorage.setItem("token", response.data.access_token)

// //       // ✅ Save user object
// //       localStorage.setItem("user", JSON.stringify(response.data.user))

// //       localStorage.setItem("role", response.data.user.role)

// //       // ✅ Redirect after login
// //       navigate("/dashboard")

// //     } catch (error) {
// //       alert("Invalid email or password")
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   return (
// //     <div className="min-h-screen flex items-center justify-center bg-gray-100">
// //       <form
// //         onSubmit={handleLogin}
// //         className="bg-white w-full max-w-sm p-6 rounded-lg shadow-md space-y-4"
// //       >
// //         <h2 className="text-xl font-semibold text-center text-purple-700">
// //           Login
// //         </h2>

// //         <Input
// //           icon={<Mail size={16} />}
// //           placeholder="Email"
// //           value={email}
// //           onChange={setEmail}
// //         />

// //         <Input
// //           icon={<Lock size={16} />}
// //           placeholder="Password"
// //           type="password"
// //           value={password}
// //           onChange={setPassword}
// //         />

// //         <button
// //           type="submit"
// //           disabled={loading}
// //           className="w-full h-10 text-sm bg-purple-600 text-white rounded-md hover:bg-purple-700 transition"
// //         >
// //           {loading ? "Logging in..." : "Login"}
// //         </button>

// //         <p className="text-xs text-center">
// //           Don't have an account?{" "}
// //           <Link to="/signup" className="text-purple-600">
// //             Sign up
// //           </Link>
// //         </p>
// //       </form>
// //     </div>
// //   )
// // }

// // /* ================= INPUT COMPONENT ================= */

// // function Input({
// //   icon,
// //   placeholder,
// //   value,
// //   onChange,
// //   type = "text",
// // }: any) {
// //   return (
// //     <div className="relative">
// //       <span className="absolute left-3 top-3 text-gray-400">
// //         {icon}
// //       </span>
// //       <input
// //         type={type}
// //         placeholder={placeholder}
// //         value={value}
// //         onChange={(e) => onChange(e.target.value)}
// //         required
// //         className="w-full h-10 pl-10 pr-3 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
// //       />
// //     </div>
// //   )
// // }







// // v2



// // "use client"

// // import { useState } from "react"
// // import { useNavigate, Link } from "react-router-dom"
// // import { api } from "../lib/api"
// // import { Mail, Lock } from "lucide-react"

// // export default function LoginPage() {
// //   const [email, setEmail] = useState("")
// //   const [password, setPassword] = useState("")
// //   const [loading, setLoading] = useState(false)

// //   const navigate = useNavigate()

// //   // =====================================================
// //   // LOGIN
// //   // =====================================================

// //   const handleLogin = async (e: React.FormEvent) => {
// //     e.preventDefault()
// //     setLoading(true)

// //     try {
// //       // =================================================
// //       // 1. LOGIN
// //       // =================================================

// //       const response = await api.post("/auth/login", {
// //         email,
// //         password,
// //       })

// //       const token = response.data.access_token
// //       const loginUser = response.data.user

// //       // =================================================
// //       // 2. SAVE JWT TOKEN
// //       // =================================================

// //       localStorage.setItem("token", token)

// //       // =================================================
// //       // 3. SAVE BASIC USER INFORMATION
// //       // =================================================

// //       localStorage.setItem(
// //         "user",
// //         JSON.stringify(loginUser)
// //       )

// //       localStorage.setItem(
// //         "role",
// //         loginUser.role
// //       )

// //       // =================================================
// //       // 4. GET COMPLETE USER + PERMISSIONS
// //       // =================================================

// //       const meResponse = await api.get("/auth/me", {
// //         headers: {
// //           Authorization: `Bearer ${token}`,
// //         },
// //       })

// //       const currentUser = meResponse.data

// //       // =================================================
// //       // 5. SAVE COMPLETE USER INFORMATION
// //       // =================================================

// //       localStorage.setItem(
// //         "user",
// //         JSON.stringify(currentUser)
// //       )

// //       // =================================================
// //       // 6. SAVE ROLE
// //       // =================================================

// //       localStorage.setItem(
// //         "role",
// //         currentUser.role
// //       )

// //       // =================================================
// //       // 7. SAVE PERMISSIONS
// //       // =================================================

// //       localStorage.setItem(
// //         "permissions",
// //         JSON.stringify(
// //           currentUser.permissions || []
// //         )
// //       )

// //       // =================================================
// //       // 8. DEBUG
// //       // Remove these later if not required.
// //       // =================================================

// //       console.log("Login successful")
// //       console.log("User:", currentUser)
// //       console.log("Role:", currentUser.role)
// //       console.log(
// //         "Organization:",
// //         currentUser.organization_id
// //       )
// //       console.log(
// //         "Permissions:",
// //         currentUser.permissions
// //       )

// //       // =================================================
// //       // 9. REDIRECT
// //       // =================================================

// //       navigate("/dashboard")

// //     } catch (error) {
// //       // =================================================
// //       // LOGIN FAILED
// //       // =================================================

// //       console.error("Login error:", error)

// //       // Clear incomplete authentication data

// //       localStorage.removeItem("token")
// //       localStorage.removeItem("user")
// //       localStorage.removeItem("role")
// //       localStorage.removeItem("permissions")

// //       alert("Invalid email or password")

// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   // =====================================================
// //   // UI
// //   // =====================================================

// //   return (
// //     <div className="min-h-screen flex items-center justify-center bg-gray-50">

// //       <form
// //         onSubmit={handleLogin}
// //         className="w-full max-w-md bg-white p-8 rounded-xl shadow-md"
// //       >

// //         {/* =================================================
// //             HEADER
// //         ================================================= */}

// //         <div className="mb-6 text-center">

// //           <h1 className="text-2xl font-semibold text-gray-800">
// //             Login
// //           </h1>

// //           <p className="text-sm text-gray-500 mt-1">
// //             Sign in to your Distomatic account
// //           </p>

// //         </div>

// //         {/* =================================================
// //             EMAIL
// //         ================================================= */}

// //         <div className="mb-4">

// //           <Input
// //             icon={<Mail size={16} />}
// //             placeholder="Email"
// //             value={email}
// //             onChange={setEmail}
// //             type="email"
// //           />

// //         </div>

// //         {/* =================================================
// //             PASSWORD
// //         ================================================= */}

// //         <div className="mb-6">

// //           <Input
// //             icon={<Lock size={16} />}
// //             placeholder="Password"
// //             type="password"
// //             value={password}
// //             onChange={setPassword}
// //           />

// //         </div>

// //         {/* =================================================
// //             LOGIN BUTTON
// //         ================================================= */}

// //         <button
// //           type="submit"
// //           disabled={loading}
// //           className="w-full h-10 text-sm bg-purple-600 text-white rounded-md hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
// //         >
// //           {loading ? "Logging in..." : "Login"}
// //         </button>

// //         {/* =================================================
// //             SIGN UP
// //         ================================================= */}

// //         <p className="text-xs text-center mt-5 text-gray-500">

// //           Don't have an account?{" "}

// //           <Link
// //             to="/signup"
// //             className="text-purple-600 hover:text-purple-700"
// //           >
// //             Sign up
// //           </Link>

// //         </p>

// //       </form>

// //     </div>
// //   )
// // }


// // /* =====================================================
// //    INPUT COMPONENT
// // ===================================================== */

// // interface InputProps {
// //   icon: React.ReactNode
// //   placeholder: string
// //   value: string
// //   onChange: (value: string) => void
// //   type?: string
// // }

// // function Input({
// //   icon,
// //   placeholder,
// //   value,
// //   onChange,
// //   type = "text",
// // }: InputProps) {

// //   return (
// //     <div className="relative">

// //       {/* Icon */}

// //       <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
// //         {icon}
// //       </div>

// //       {/* Input */}

// //       <input
// //         type={type}
// //         placeholder={placeholder}
// //         value={value}
// //         onChange={(e) => onChange(e.target.value)}
// //         required
// //         className="w-full h-10 pl-10 pr-3 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
// //       />

// //     </div>
// //   )
// // }










// // upgraded v3 


// "use client"

// import { useState, useRef } from "react"
// import { useNavigate, Link } from "react-router-dom"
// import { api } from "../lib/api"
// import {
//   Mail,
//   Lock,
//   Eye,
//   EyeOff,
//   Loader2,
//   AlertCircle,
//   Boxes,
//   ShieldCheck,
//   Building2,
// } from "lucide-react"

// // =====================================================
// // TYPES
// // =====================================================

// interface CurrentUser {
//   id: number
//   name: string
//   email: string
//   role: string
//   role_id: number
//   organization_id: number
//   organization_name?: string
//   permissions: string[]
// }

// type FieldErrors = {
//   email?: string
//   password?: string
// }

// // =====================================================
// // HELPERS
// // =====================================================

// const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// function clearAuthStorage() {
//   localStorage.removeItem("token")
//   localStorage.removeItem("user")
//   localStorage.removeItem("role")
//   localStorage.removeItem("permissions")
// }

// export default function LoginPage() {
//   const [email, setEmail] = useState("")
//   const [password, setPassword] = useState("")
//   const [showPassword, setShowPassword] = useState(false)
//   const [loading, setLoading] = useState(false)
//   const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
//   const [formError, setFormError] = useState<string | null>(null)

//   // Prevents duplicate submissions (e.g. double Enter press)
//   const submittingRef = useRef(false)

//   const navigate = useNavigate()

//   // =====================================================
//   // VALIDATION
//   // =====================================================

//   function validate(rawEmail: string, rawPassword: string): FieldErrors {
//     const errors: FieldErrors = {}

//     if (!rawEmail.trim()) {
//       errors.email = "Email is required."
//     } else if (!EMAIL_REGEX.test(rawEmail.trim())) {
//       errors.email = "Enter a valid email address."
//     }

//     if (!rawPassword) {
//       errors.password = "Password is required."
//     }

//     return errors
//   }

//   // =====================================================
//   // LOGIN
//   // =====================================================

//   const handleLogin = async (e: React.FormEvent) => {
//     e.preventDefault()

//     if (submittingRef.current) return

//     setFormError(null)

//     const normalizedEmail = email.trim().toLowerCase()
//     const errors = validate(normalizedEmail, password)
//     setFieldErrors(errors)

//     if (Object.keys(errors).length > 0) {
//       return
//     }

//     submittingRef.current = true
//     setLoading(true)

//     let token: string | null = null

//     try {
//       // =================================================
//       // 1. LOGIN
//       // =================================================

//       const loginResponse = await api.post("/auth/login", {
//         email: normalizedEmail,
//         password,
//       })

//       token = loginResponse.data.access_token

//       if (!token) {
//         throw new Error("NO_TOKEN")
//       }

//       // =================================================
//       // 2. TEMPORARILY STORE TOKEN
//       // Required so the axios interceptor (or the explicit
//       // header below) can authorize the /auth/me call.
//       // Cleared immediately if /auth/me fails.
//       // =================================================

//       localStorage.setItem("token", token)

//       // =================================================
//       // 3. FETCH COMPLETE USER + PERMISSIONS
//       // =================================================

//       const meResponse = await api.get<CurrentUser>("/auth/me", {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       })

//       const currentUser = meResponse.data

//       // =================================================
//       // 4. PERSIST AUTHENTICATED STATE
//       // (keys unchanged for compatibility with the rest
//       // of the application)
//       // =================================================

//       localStorage.setItem("user", JSON.stringify(currentUser))
//       localStorage.setItem("role", currentUser.role)
//       localStorage.setItem(
//         "permissions",
//         JSON.stringify(currentUser.permissions || [])
//       )

//       // =================================================
//       // 5. REDIRECT
//       // =================================================

//       navigate("/dashboard")
//     } catch (error: any) {
//       // =================================================
//       // LOGIN OR /auth/me FAILED
//       // Never leave a partially authenticated session.
//       // =================================================

//       clearAuthStorage()

//       const status = error?.response?.status

//       if (status === 400 || status === 401) {
//         setFormError("Invalid email or password.")
//       } else if (error?.request) {
//         // Request was made but no response received
//         setFormError("Unable to sign in right now. Please try again.")
//       } else {
//         setFormError("Something went wrong. Please try again.")
//       }
//     } finally {
//       setLoading(false)
//       submittingRef.current = false
//     }
//   }

//   const hasFormError = Boolean(formError)

//   // =====================================================
//   // UI
//   // =====================================================

//   return (
//     <div className="min-h-screen flex bg-white">
//       {/* =================================================
//           LEFT PANEL — BRAND
//           Hidden on small screens
//       ================================================= */}

//       <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-900 text-white flex-col justify-between overflow-hidden">
//         {/* Subtle premium sheen */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white/10 blur-3xl"
//         />
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl"
//         />

//         {/* Ledger-style background texture */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0 opacity-[0.06] font-mono text-[11px] leading-6 whitespace-pre select-none p-8"
//         >
//           {Array.from({ length: 40 }).map((_, i) => (
//             <div key={i}>
//               SKU-{(1000 + i * 7).toString().padStart(5, "0")}{"  "}
//               QTY {(12 + i) % 99}{"  "}
//               WH-{(i % 4) + 1}{"  "}
//               STATUS {i % 3 === 0 ? "IN_TRANSIT" : i % 3 === 1 ? "RECEIVED" : "PENDING"}
//             </div>
//           ))}
//         </div>

//         <div className="relative px-12 pt-12">
//           <div className="flex items-center gap-2.5">
//             <div className="flex h-9 w-9 items-center justify-center rounded-md bg-white shadow-sm shadow-black/10">
//               <Boxes size={18} className="text-indigo-600" strokeWidth={2.5} />
//             </div>
//             <span className="text-lg font-semibold tracking-tight">
//               i3DMS
//             </span>
//           </div>
//         </div>

//         <div className="relative px-12 pb-16 max-w-md">
//           <h2 className="text-[28px] leading-tight font-semibold tracking-tight text-white">
//             Distribution operations,
//             <br />
//             under one system of record.
//           </h2>

//           <p className="mt-4 text-sm text-indigo-100/80 leading-relaxed">
//             Inventory, invoicing, and payments for every organization you
//             operate — governed by role-based access and a single audit
//             trail.
//           </p>

//           <ul className="mt-10 space-y-4">
//             <li className="flex items-start gap-3">
//               <ShieldCheck size={18} className="mt-0.5 shrink-0 text-white" />
//               <span className="text-sm text-indigo-100/90">
//                 Role-based permissions enforced by your organization's
//                 backend, not the browser.
//               </span>
//             </li>
//             <li className="flex items-start gap-3">
//               <Building2 size={18} className="mt-0.5 shrink-0 text-white" />
//               <span className="text-sm text-indigo-100/90">
//                 Multi-tenant by design — each organization's data stays
//                 isolated.
//               </span>
//             </li>
//             <li className="flex items-start gap-3">
//               <Boxes size={18} className="mt-0.5 shrink-0 text-white" />
//               <span className="text-sm text-indigo-100/90">
//                 One login for inventory, invoicing, and payment
//                 workflows.
//               </span>
//             </li>
//           </ul>
//         </div>
//       </div>

//       {/* =================================================
//           RIGHT PANEL — LOGIN FORM
//       ================================================= */}

//       <div className="flex w-full lg:w-1/2 items-center justify-center px-6 py-12">
//         <div className="w-full max-w-sm">
//           {/* Mobile-only brand mark */}
//           <div className="mb-8 flex items-center gap-2.5 lg:hidden">
//             <div className="flex h-8 w-8 items-center justify-center rounded-md bg-indigo-600">
//               <Boxes size={16} className="text-white" strokeWidth={2.5} />
//             </div>
//             <span className="text-base font-semibold tracking-tight text-slate-900">
//               i3DMS
//             </span>
//           </div>

//           <div className="mb-8">
//             <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
//               Welcome back
//             </h1>
//             <p className="mt-1.5 text-sm text-slate-500">
//               Sign in to your i3DMS account
//             </p>
//           </div>

//           <form onSubmit={handleLogin} noValidate>
//             {/* =================================================
//                 FORM-LEVEL ERROR
//             ================================================= */}

//             {hasFormError && (
//               <div
//                 role="alert"
//                 aria-live="assertive"
//                 className="mb-5 flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700"
//               >
//                 <AlertCircle size={16} className="mt-0.5 shrink-0" />
//                 <span>{formError}</span>
//               </div>
//             )}

//             {/* =================================================
//                 EMAIL
//             ================================================= */}

//             <div className="mb-4">
//               <label
//                 htmlFor="email"
//                 className="mb-1.5 block text-sm font-medium text-slate-700"
//               >
//                 Email
//               </label>
//               <div className="relative">
//                 <Mail
//                   size={16}
//                   className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//                 />
//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   autoComplete="email"
//                   placeholder="you@company.com"
//                   value={email}
//                   disabled={loading}
//                   aria-invalid={Boolean(fieldErrors.email)}
//                   aria-describedby={fieldErrors.email ? "email-error" : undefined}
//                   onChange={(e) => {
//                     setEmail(e.target.value)
//                     if (fieldErrors.email) {
//                       setFieldErrors((prev) => ({ ...prev, email: undefined }))
//                     }
//                   }}
//                   className={`h-11 w-full rounded-lg border bg-white pl-10 pr-3 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 transition focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400 ${
//                     fieldErrors.email
//                       ? "border-red-300 focus:ring-red-500"
//                       : "border-slate-300 focus:border-indigo-600 focus:ring-indigo-600"
//                   }`}
//                 />
//               </div>
//               {fieldErrors.email && (
//                 <p id="email-error" className="mt-1.5 text-xs text-red-600">
//                   {fieldErrors.email}
//                 </p>
//               )}
//             </div>

//             {/* =================================================
//                 PASSWORD
//             ================================================= */}

//             <div className="mb-3">
//               <div className="mb-1.5 flex items-center justify-between">
//                 <label
//                   htmlFor="password"
//                   className="text-sm font-medium text-slate-700"
//                 >
//                   Password
//                 </label>
//                 <Link
//                   to="/forgot-password"
//                   className="text-xs font-medium text-indigo-600 underline-offset-2 hover:underline"
//                 >
//                   Forgot password?
//                 </Link>
//               </div>
//               <div className="relative">
//                 <Lock
//                   size={16}
//                   className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//                 />
//                 <input
//                   id="password"
//                   name="password"
//                   type={showPassword ? "text" : "password"}
//                   autoComplete="current-password"
//                   placeholder="••••••••"
//                   value={password}
//                   disabled={loading}
//                   aria-invalid={Boolean(fieldErrors.password)}
//                   aria-describedby={
//                     fieldErrors.password ? "password-error" : undefined
//                   }
//                   onChange={(e) => {
//                     setPassword(e.target.value)
//                     if (fieldErrors.password) {
//                       setFieldErrors((prev) => ({ ...prev, password: undefined }))
//                     }
//                   }}
//                   className={`h-11 w-full rounded-lg border bg-white pl-10 pr-10 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 transition focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400 ${
//                     fieldErrors.password
//                       ? "border-red-300 focus:ring-red-500"
//                       : "border-slate-300 focus:border-indigo-600 focus:ring-indigo-600"
//                   }`}
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword((v) => !v)}
//                   disabled={loading}
//                   aria-label={showPassword ? "Hide password" : "Show password"}
//                   aria-pressed={showPassword}
//                   className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-600 disabled:cursor-not-allowed"
//                 >
//                   {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
//                 </button>
//               </div>
//               {fieldErrors.password && (
//                 <p id="password-error" className="mt-1.5 text-xs text-red-600">
//                   {fieldErrors.password}
//                 </p>
//               )}
//             </div>

//             {/* =================================================
//                 SUBMIT
//             ================================================= */}

//             <button
//               type="submit"
//               disabled={loading}
//               className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 text-sm font-medium text-white shadow-sm shadow-indigo-600/20 transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
//             >
//               {loading && <Loader2 size={16} className="animate-spin" />}
//               {loading ? "Signing in..." : "Sign in"}
//             </button>
//           </form>

//           <p className="mt-6 text-center text-xs text-slate-500">
//             Need access?{" "}
//             <span className="text-slate-700">Contact your administrator.</span>
//           </p>
//         </div>
//       </div>
//     </div>
//   )
// }










"use client"

import { useState, useRef } from "react"
import { useNavigate, Link } from "react-router-dom"
import { api } from "../lib/api"
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  Boxes,
  ShieldCheck,
  Building2,
} from "lucide-react"

// =====================================================
// TYPES
// =====================================================

interface CurrentUser {
  id: number
  name: string
  email: string
  role: string
  role_id: number
  organization_id: number
  organization_name?: string
  permissions: string[]
}

type FieldErrors = {
  email?: string
  password?: string
}

// =====================================================
// HELPERS
// =====================================================

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function clearAuthStorage() {
  localStorage.removeItem("token")
  localStorage.removeItem("user")
  localStorage.removeItem("role")
  localStorage.removeItem("permissions")
}

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)

  // Prevents duplicate submissions (e.g. double Enter press)
  const submittingRef = useRef(false)

  const navigate = useNavigate()

  // =====================================================
  // VALIDATION
  // =====================================================

  function validate(rawEmail: string, rawPassword: string): FieldErrors {
    const errors: FieldErrors = {}

    if (!rawEmail.trim()) {
      errors.email = "Email is required."
    } else if (!EMAIL_REGEX.test(rawEmail.trim())) {
      errors.email = "Enter a valid email address."
    }

    if (!rawPassword) {
      errors.password = "Password is required."
    }

    return errors
  }

  // =====================================================
  // LOGIN
  // =====================================================

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()

    if (submittingRef.current) return

    setFormError(null)

    const normalizedEmail = email.trim().toLowerCase()
    const errors = validate(normalizedEmail, password)
    setFieldErrors(errors)

    if (Object.keys(errors).length > 0) {
      return
    }

    submittingRef.current = true
    setLoading(true)

    let token: string | null = null

    try {
      // =================================================
      // 1. LOGIN
      // =================================================

      const loginResponse = await api.post("/auth/login", {
        email: normalizedEmail,
        password,
      })

      token = loginResponse.data.access_token

      if (!token) {
        throw new Error("NO_TOKEN")
      }

      // =================================================
      // 2. TEMPORARILY STORE TOKEN
      // Required so the axios interceptor (or the explicit
      // header below) can authorize the /auth/me call.
      // Cleared immediately if /auth/me fails.
      // =================================================

      localStorage.setItem("token", token)

      // =================================================
      // 3. FETCH COMPLETE USER + PERMISSIONS
      // =================================================

      const meResponse = await api.get<CurrentUser>("/auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const currentUser = meResponse.data

      // =================================================
      // 4. PERSIST AUTHENTICATED STATE
      // (keys unchanged for compatibility with the rest
      // of the application)
      // =================================================

      localStorage.setItem("user", JSON.stringify(currentUser))
      localStorage.setItem("role", currentUser.role)
      localStorage.setItem(
        "permissions",
        JSON.stringify(currentUser.permissions || [])
      )

      // =================================================
      // 5. REDIRECT
      // =================================================

      navigate("/dashboard")
    } catch (error: any) {
      // =================================================
      // LOGIN OR /auth/me FAILED
      // Never leave a partially authenticated session.
      // =================================================

      clearAuthStorage()

      const status = error?.response?.status

      if (status === 400 || status === 401) {
        setFormError("Invalid email or password.")
      } else if (error?.request) {
        // Request was made but no response received
        setFormError("Unable to sign in right now. Please try again.")
      } else {
        setFormError("Something went wrong. Please try again.")
      }
    } finally {
      setLoading(false)
      submittingRef.current = false
    }
  }

  const hasFormError = Boolean(formError)

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="min-h-screen flex bg-white">
      {/* =================================================
          KEYFRAMES
          Kept local to this file so the component is
          drop-in; move to your global stylesheet if you'd
          rather not ship a <style> tag per-component.
          All animations respect prefers-reduced-motion via
          the motion-safe: variant applied below.
      ================================================= */}
      <style>{`
        @keyframes i3-fade-in-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes i3-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes i3-scale-in {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes i3-float-a {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-14px, 18px); }
        }
        @keyframes i3-float-b {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(16px, -14px); }
        }
        @keyframes i3-ledger-drift {
          from { transform: translateY(0); }
          to { transform: translateY(-33.33%); }
        }
        @keyframes i3-shake {
          10%, 90% { transform: translateX(-1px); }
          20%, 80% { transform: translateX(2px); }
          30%, 50%, 70% { transform: translateX(-4px); }
          40%, 60% { transform: translateX(4px); }
        }
      `}</style>

      {/* =================================================
          LEFT PANEL — BRAND
          Hidden on small screens
      ================================================= */}

      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-900 text-white flex-col justify-between overflow-hidden">
        {/* Subtle premium sheen — gently drifting glow blooms */}
        <div
          aria-hidden="true"
          className="motion-safe:[animation:i3-float-a_9s_ease-in-out_infinite] pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="motion-safe:[animation:i3-float-b_11s_ease-in-out_infinite] pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl"
        />

        {/* Ledger-style background texture — slow vertical drift, like a live feed */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.06]"
        >
          <div className="motion-safe:[animation:i3-ledger-drift_40s_linear_infinite] font-mono text-[11px] leading-6 whitespace-pre select-none p-8">
            {Array.from({ length: 120 }).map((_, i) => (
              <div key={i}>
                SKU-{(1000 + i * 7).toString().padStart(5, "0")}{"  "}
                QTY {(12 + i) % 99}{"  "}
                WH-{(i % 4) + 1}{"  "}
                STATUS {i % 3 === 0 ? "IN_TRANSIT" : i % 3 === 1 ? "RECEIVED" : "PENDING"}
              </div>
            ))}
          </div>
        </div>

        <div className="relative px-12 pt-12">
          <div
            className="motion-safe:[animation:i3-fade-in_0.6s_ease-out_both] flex items-center gap-2.5"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-white shadow-sm shadow-black/10">
              <Boxes size={18} className="text-indigo-600" strokeWidth={2.5} />
            </div>
            <span className="text-lg font-semibold tracking-tight">
              i3DMS
            </span>
          </div>
        </div>

        <div className="relative px-12 pb-16 max-w-md">
          <h2
            className="motion-safe:[animation:i3-fade-in-up_0.7s_ease-out_0.1s_both] text-[28px] leading-tight font-semibold tracking-tight text-white"
          >
            Distribution operations,
            <br />
            under one system of record.
          </h2>

          <p
            className="motion-safe:[animation:i3-fade-in-up_0.7s_ease-out_0.2s_both] mt-4 text-sm text-indigo-100/80 leading-relaxed"
          >
            Inventory, invoicing, and payments for every organization you
            operate — governed by role-based access and a single audit
            trail.
          </p>

          <ul className="mt-10 space-y-4">
            <li
              className="motion-safe:[animation:i3-fade-in-up_0.6s_ease-out_0.3s_both] flex items-start gap-3"
            >
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-white" />
              <span className="text-sm text-indigo-100/90">
                Role-based permissions enforced by your organization's
                backend, not the browser.
              </span>
            </li>
            <li
              className="motion-safe:[animation:i3-fade-in-up_0.6s_ease-out_0.4s_both] flex items-start gap-3"
            >
              <Building2 size={18} className="mt-0.5 shrink-0 text-white" />
              <span className="text-sm text-indigo-100/90">
                Multi-tenant by design — each organization's data stays
                isolated.
              </span>
            </li>
            <li
              className="motion-safe:[animation:i3-fade-in-up_0.6s_ease-out_0.5s_both] flex items-start gap-3"
            >
              <Boxes size={18} className="mt-0.5 shrink-0 text-white" />
              <span className="text-sm text-indigo-100/90">
                One login for inventory, invoicing, and payment
                workflows.
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* =================================================
          RIGHT PANEL — LOGIN FORM
      ================================================= */}

      <div className="flex w-full lg:w-1/2 items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          {/* Mobile-only brand mark */}
          <div className="motion-safe:[animation:i3-scale-in_0.5s_ease-out_both] mb-8 flex items-center gap-2.5 lg:hidden">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-indigo-600">
              <Boxes size={16} className="text-white" strokeWidth={2.5} />
            </div>
            <span className="text-base font-semibold tracking-tight text-slate-900">
              i3DMS
            </span>
          </div>

          <div className="motion-safe:[animation:i3-fade-in-up_0.5s_ease-out_both] mb-8">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              Welcome back
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">
              Sign in to your i3DMS account
            </p>
          </div>

          <form onSubmit={handleLogin} noValidate>
            {/* =================================================
                FORM-LEVEL ERROR
            ================================================= */}

            {hasFormError && (
              <div
                role="alert"
                aria-live="assertive"
                className="motion-safe:[animation:i3-fade-in_0.25s_ease-out_both,i3-shake_0.4s_ease-in-out_0.25s_both] mb-5 flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700"
              >
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            {/* =================================================
                EMAIL
            ================================================= */}

            <div className="motion-safe:[animation:i3-fade-in-up_0.5s_ease-out_0.05s_both] mb-4">
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Email
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={email}
                  disabled={loading}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "email-error" : undefined}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (fieldErrors.email) {
                      setFieldErrors((prev) => ({ ...prev, email: undefined }))
                    }
                  }}
                  className={`h-11 w-full rounded-lg border bg-white pl-10 pr-3 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 transition focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400 ${
                    fieldErrors.email
                      ? "border-red-300 focus:ring-red-500"
                      : "border-slate-300 focus:border-indigo-600 focus:ring-indigo-600"
                  }`}
                />
              </div>
              {fieldErrors.email && (
                <p id="email-error" className="mt-1.5 text-xs text-red-600">
                  {fieldErrors.email}
                </p>
              )}
            </div>

            {/* =================================================
                PASSWORD
            ================================================= */}

            <div className="motion-safe:[animation:i3-fade-in-up_0.5s_ease-out_0.1s_both] mb-3">
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-slate-700"
                >
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-medium text-indigo-600 underline-offset-2 hover:underline"
                >
                  {/* Forgot password? */}
                </Link>
              </div>
              <div className="relative">
                <Lock
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  disabled={loading}
                  aria-invalid={Boolean(fieldErrors.password)}
                  aria-describedby={
                    fieldErrors.password ? "password-error" : undefined
                  }
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (fieldErrors.password) {
                      setFieldErrors((prev) => ({ ...prev, password: undefined }))
                    }
                  }}
                  className={`h-11 w-full rounded-lg border bg-white pl-10 pr-10 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 transition focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400 ${
                    fieldErrors.password
                      ? "border-red-300 focus:ring-red-500"
                      : "border-slate-300 focus:border-indigo-600 focus:ring-indigo-600"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  disabled={loading}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-600 disabled:cursor-not-allowed"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {fieldErrors.password && (
                <p id="password-error" className="mt-1.5 text-xs text-red-600">
                  {fieldErrors.password}
                </p>
              )}
            </div>

            {/* =================================================
                SUBMIT
            ================================================= */}

            <button
              type="submit"
              disabled={loading}
              className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 text-sm font-medium text-white shadow-sm shadow-indigo-600/20 transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading && <Loader2 size={16} className="animate-spin" />}
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-500">
            Need access?{" "}
            <span className="text-slate-700">Contact your administrator.</span>
          </p>
        </div>
      </div>
    </div>
  )
}