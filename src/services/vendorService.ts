// import axios from "axios"
// import { Vendor } from "../types/vendor"

// const API = axios.create({
//   baseURL: "http://127.0.0.1:8000",
// })

// API.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token")
//   if (token) config.headers.Authorization = `Bearer ${token}`
//   return config
// })

// // GET /vendors/
// export const getVendors = async (): Promise<Vendor[]> => {
//   const res = await API.get("/vendors/")
//   return res.data
// }

// // POST /vendors/
// export const createVendor = async (data: Partial<Vendor>) => {
//   const res = await API.post("/vendors/", data)
//   return res.data
// }

// // GET /vendors/{id}
// export const getVendorById = async (id: number) => {
//   const res = await API.get(`/vendors/${id}`)
//   return res.data
// }

// // PUT /vendors/{id}
// export const updateVendor = async (id: number, data: Partial<Vendor>) => {
//   const res = await API.put(`/vendors/${id}`, data)
//   return res.data
// }

// // DELETE /vendors/{id}
// export const deleteVendor = async (id: number) => {
//   await API.delete(`/vendors/${id}`)
// }





import axios from "axios"
import { Vendor } from "../types/vendor"

// BUG FIX: this used to hardcode "http://127.0.0.1:8000" directly,
// while api.ts (the app's main client) correctly reads
// VITE_API_BASE_URL with the same fallback. Two different axios
// instances disagreeing on how to reach the backend is what caused
// real CORS/network failures specifically on vendor calls -- now
// both use the identical resolution logic.
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

const API = axios.create({
  baseURL: API_BASE_URL,
})

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token")
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const getVendors = async (): Promise<Vendor[]> => {
  const res = await API.get("/vendors/")
  return res.data
}

export const createVendor = async (data: Partial<Vendor>) => {
  const res = await API.post("/vendors/", data)
  return res.data
}

export const getVendorById = async (id: number) => {
  const res = await API.get(`/vendors/${id}`)
  return res.data
}

export const updateVendor = async (id: number, data: Partial<Vendor>) => {
  const res = await API.put(`/vendors/${id}`, data)
  return res.data
}

export const deleteVendor = async (id: number) => {
  await API.delete(`/vendors/${id}`)
}
