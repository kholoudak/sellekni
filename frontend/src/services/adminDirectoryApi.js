
import axios from 'axios'

const adminDirectoryApi = axios.create({
  baseURL: import.meta.env.VITE_API_DIRECTORY,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

export default adminDirectoryApi
