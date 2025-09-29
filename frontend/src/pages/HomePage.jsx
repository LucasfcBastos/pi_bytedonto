import { useState, useEffect } from 'react'
import '../css/header.css'
import logo from '../img/logo.png'

function HomePage() {
    const [isOpen, setIsOpen] = useState(false)

    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : 'auto'
    }, [isOpen])

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (
                e.target.closest("#login-menu") === null &&
                e.target.closest("#login-button") === null
            ) {
                setIsOpen(false)
            }
        }
        if (isOpen) document.addEventListener("click", handleClickOutside)
        return () => document.removeEventListener("click", handleClickOutside)
    }, [isOpen])

    return (
        <div className="home-page">
            <header className='hoge'>
                <img src={logo} alt="Logo" style={{ height: "1.5em" }} />

                <div style={{ backgroundColor: '#fff', borderRadius: '1em', padding: '0.5em', border: '0.1em solid #000' }}>
                    <button id="login-button" onClick={() => setIsOpen(!isOpen)}>
                        Login
                    </button>

                    {isOpen && (
                        <div id="login-menu" className="dropdown-menu">
                            <a href="/owner/sign_in">Dono</a>
                            <a href="/professional/sign_in">Profissional</a>
                            <a href="/attendant/sign_in">Atendimento</a>
                        </div>
                    )}
                </div>
            </header>

            <div style={{width: '100%', height: '200vh', backgroundColor: '#7f7c7cff'}} />
        </div>
    )
}

export default HomePage