
import axios from 'axios'

const directoryApi = axios.create({
  baseURL: import.meta.env.VITE_API_DIRECTORY,
  withCredentials: false,
  headers: {
    'Content-Type': 'application/json',
  },
})

export default directoryApi
