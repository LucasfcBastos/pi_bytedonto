import { Routes, Route } from 'react-router-dom'

import HomePage from './pages/HomePage'

import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import PassLost from './pages/PassLost'

import Home from './pages/Home'

import ErrorPage from './pages/ErrorPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route path="/owner/sign_in" element={<Login text="DONO" type="owner" />} />
      <Route path="/owner/sign_up" element={<Cadastro text="DONO" type="owner" />} />
      <Route path="/owner/password/new" element={<PassLost text="DONO" type="owner" />} />

      <Route path="/professional/sign_in" element={<Login text="PROFISSIONAL" type="professional" />} />
      <Route path="/professional/sign_up" element={<Cadastro text="PROFISSIONAL" type="professional" />} />
      <Route path="/professional/password/new" element={<PassLost text="PROFISSIONAL" />} />

      <Route path="/attendant/sign_in" element={<Login text="ATENDENTE" type="attendant" />} />
      <Route path="/attendant/sign_up" element={<Cadastro text="ATENDENTE" type="attendant" />} />
      <Route path="/attendant/password/new" element={<PassLost text="ATENDENTE" />} />

      <Route path="/home/:type" element={<Home />} />
      
      <Route path="/error" element={<ErrorPage />} />
    </Routes>
  )
}

export default App