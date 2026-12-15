import axios from 'axios'

const authApi = axios.create({
  baseURL: import.meta.env.VITE_API_AUTH,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

export default authApi