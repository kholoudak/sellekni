
import axios from 'axios'

const profileApi = axios.create({
  baseURL: import.meta.env.VITE_API_PROFILE,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

export default profileApi
