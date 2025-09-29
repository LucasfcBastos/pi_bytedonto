import '../css/sign.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginUser } from '../services/api' // import do serviço

function Login({ text, type }) {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    try {
      const data = await loginUser({ email, password, type })
      localStorage.setItem('user', JSON.stringify(data.user))
      localStorage.setItem('token', data.token)
      navigate(`/home/${data.user.type}`)
    } catch (err) {
      alert(err.response?.data?.message || 'Erro no login')
    }
  }

  return (
    <div className='sing' style={{ display: "flex" }}>
      <div className='camp fixed' style={{ backgroundImage: "url(https://www.gestaods.com.br/wp-content/uploads/2024/06/recepcao-de-clinica-medica.jpg)", position: "fixed"}} />
      <div className='camp' style={{ alignItems: "center", display: "flex", flexDirection: "column", marginLeft: "50%", padding: "1.5em" }}>
        <a href="/"> &lt; voltar para a pagina inicial </a>
        <p> você está se registrando como <strong>{text}</strong></p>
        <form style={{ width: "90%" }} onSubmit={handleLogin}>
          <label>Email *<input type="text" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
          <label>Senha *<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></label>
          <div style={{ display: "flex", justifyContent: "space-between"}}>
            <label style={{ display: "block" }}><input type="checkbox" />lembre de mim</label>
            <a href={`/${type}/password/new`}>esqueci minha senha</a>
          </div>
          <div style={{display: "flex", flexDirection: "column", alignItems: "center"}}>
            <button type="submit">Fazer Login</button>
            <a href={`/${type}/sign_up`}>Não possui cadastro? VAMOS CADASTRAR</a>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login