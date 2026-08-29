// // // import axios from "axios"

// // // // const API_BASE_URL = "https://chiliadic-antony-geratologic.ngrok-free.dev"
// // // const API_BASE_URL = "http://127.0.0.1:8000"

// // // export const api = axios.create({
// // //   baseURL: API_BASE_URL,
// // // })

// // // // Request interceptor to attach token
// // // api.interceptors.request.use(
// // //   (config) => {
// // //     const token = localStorage.getItem("token")
// // //     if (token) {
// // //       config.headers.Authorization = `Bearer ${token}`
// // //     }
// // //     return config
// // //   },
// // //   (error) => {
// // //     return Promise.reject(error)
// // //   },
// // // )

// // // // Response interceptor for token expiry
// // // api.interceptors.response.use(
// // //   (response) => response,
// // //   (error) => {
// // //     if (error.response?.status === 401) {
// // //       localStorage.removeItem("token")
// // //       localStorage.removeItem("user")
// // //       window.location.href = "/login"
// // //     }
// // //     return Promise.reject(error)
// // //   },
// // // )





// // // below is docker 

// // // import axios from "axios"

// // // const API_BASE_URL =
// // //   import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"

// // // export const api = axios.create({
// // //   baseURL: API_BASE_URL,
// // // })

// // // // Attach token
// // // api.interceptors.request.use((config) => {
// // //   const token = localStorage.getItem("token")
// // //   if (token) {
// // //     config.headers.Authorization = `Bearer ${token}`
// // //   }
// // //   return config
// // // })

// // // // Handle 401 globally
// // // api.interceptors.response.use(
// // //   (response) => response,
// // //   (error) => {
// // //     if (error.response?.status === 401) {
// // //       localStorage.removeItem("token")
// // //       localStorage.removeItem("user")
// // //       window.location.href = "/login"
// // //     }
// // //     return Promise.reject(error)
// // //   }
// // // )




// // import axios from "axios"

// // // const API_BASE_URL =
// // //   import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"

// // // above is docker 
// // // below is local

// // const API_BASE_URL =
// //   import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"


// // export const api = axios.create({
// //   baseURL: API_BASE_URL,
// // })

// // // Attach token
// // api.interceptors.request.use((config) => {
// //   const token = localStorage.getItem("token")
// //   if (token) {
// //     config.headers.Authorization = `Bearer ${token}`
// //   }
// //   return config
// // })

// // // Handle 401
// // api.interceptors.response.use(
// //   (res) => res,
// //   (err) => {
// //     if (err.response?.status === 401) {
// //       localStorage.removeItem("token")
// //       localStorage.removeItem("user")
// //       window.location.href = "/login"
// //     }
// //     return Promise.reject(err)
// //   }
// // )




// // temp


// // src/api/api.ts

// // import axios from "axios"
// // console.log("API BASE:", import.meta.env.VITE_API_BASE_URL)

// // const API_BASE_URL =
// //   import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"

// // export const api = axios.create({
// //   baseURL: API_BASE_URL,
// // })






// import axios from "axios"

// console.log("API BASE:", import.meta.env.VITE_API_BASE_URL)

// const API_BASE_URL =
//   import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"

// export const api = axios.create({
//   baseURL: API_BASE_URL,
// })

// /* ================================
//    🔐 AUTO ATTACH JWT TOKEN
// ================================ */

// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("token")

//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`
//     }

//     return config
//   },
//   (error) => {
//     return Promise.reject(error)
//   }
// )




import axios from "axios";

/* ================================
   🌐 BASE URL
================================ */

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

console.log("API BASE:", API_BASE_URL);

/* ================================
   🚀 AXIOS INSTANCE
================================ */

export const api = axios.create({
  baseURL: API_BASE_URL,
});

/* ================================
   🔐 AUTO ATTACH TOKEN
================================ */

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);