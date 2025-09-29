import '../css/sign.css'

function PassLost({ text }) {
    return (
        <div className='sing' style={{ display: "flex" }}>
            <div className='camp fixed' style={{ backgroundImage: "url(https://www.gestaods.com.br/wp-content/uploads/2024/06/recepcao-de-clinica-medica.jpg)", position: "fixed"}} />
            <div className='camp' style={{ alignItems: "center", display: "flex", flexDirection: "column", marginLeft: "50%", padding: "1.5em" }}>
                <a href="/"> &lt; voltar para a pagina inicial </a>
                <p> você estar se registrando como <strong>{text}</strong></p>
                <form style={{ width: "90%" }}>
                    <label>
                        Email *
                        <input type="text" />
                    </label>
                    <div style={{justifyContent: "center", display: "flex"}}>
                        <button type="submit">Enviar instruções para resetar senha</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default PassLost