import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
})

export const loginUser = async ({ email, password, type }) => {
  const res = await api.post('/login', { email, password, type })
  return res.data
}

export const registerUser = async ({ name, email, password, type }) => {
  const res = await api.post('/register', { name, email, password, type })
  return res.data
}

export const logoutUser = async () => {
  const token = localStorage.getItem('token')
  if (!token) return
  await api.post('/logout', {}, {
    headers: { Authorization: `Bearer ${token}` }
  })
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}

export const getUserData = async () => {
  const token = localStorage.getItem('token')
  if (!token) throw new Error('Usuário não autenticado')
  const res = await api.get('/user', {
    headers: { Authorization: `Bearer ${token}` }
  })
  return res.data
}
