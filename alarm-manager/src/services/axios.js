import { Axios } from 'axios'

const api = new Axios({
  baseURL: 'http://localhost:8082',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
})

export { api }
