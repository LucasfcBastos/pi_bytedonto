import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

function Home() {
  const { type } = useParams()
  const navigate = useNavigate()
  const [user, setUser] = useState(null)

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'))
    if (!storedUser || storedUser.type !== type) {
      navigate('/error')
      return
    }
    setUser(storedUser)
  }, [type, navigate])

  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    navigate('/')
  }

  if (!user) return null 
  
  return (
    <div>
      <h1>Bem-vindo(a), {user.name}!</h1>
      <p>Você está logado como {user.type}</p>
      <button onClick={handleLogout} style={{ marginTop: '1em' }}>
        Sair
      </button>
    </div>
  )
}

export default Home