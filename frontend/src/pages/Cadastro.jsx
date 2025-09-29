import '../css/sign.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { registerUser } from '../services/api'

function Cadastro({ text, type }) {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirm, setPasswordConfirm] = useState('')

  const handleRegister = async (e) => {
    e.preventDefault()
    if (password !== passwordConfirm) {
      alert("As senhas não coincidem!")
      return
    }
    try {
      const data = await registerUser({ name, email, password, type })
      localStorage.setItem('user', JSON.stringify(data.user))
      localStorage.setItem('token', data.token)
      navigate(`/home/${data.user.type}`)
    } catch (err) {
      alert(err.response?.data?.message || 'Erro no cadastro')
    }
  }

  return (
    <div className='sing' style={{ display: "flex" }}>
      <div className='camp' style={{ alignItems: "center", display: "flex", flexDirection: "column", marginLeft: "0%", padding: "1.5em 0em" }}>
        <a href="/"> &lt; voltar para a pagina inicial </a>
        <p> Crie uma conta como <strong>{text}</strong></p>
        <form style={{ width: "90%" }} onSubmit={handleRegister}>
          <label>Nome *<input type="text" value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label>Email *<input type="text" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
          <label>Senha *<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></label>
          <label>Confirmação de senha *<input type="password" value={passwordConfirm} onChange={(e) => setPasswordConfirm(e.target.value)} /></label>
          <div style={{display: "flex", flexDirection: "column", alignItems: "center"}}>
            <button type="submit">Cadastre-se</button>
            <a href={`/${type}/sign_in`}>Já possui login? VAMOS LOGAR</a>
          </div>
        </form>
      </div>
      <div className='camp fixed' style={{ backgroundImage: "url(https://www.gestaods.com.br/wp-content/uploads/2024/06/recepcao-de-clinica-medica.jpg)", marginLeft: "50%", position: "fixed"}} />
    </div>
  )
}

export default Cadastro