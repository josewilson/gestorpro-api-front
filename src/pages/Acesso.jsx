import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { api, mensagemDeErro } from '../api.js'
import { Icone, Marca, useAviso } from '../ui.jsx'

const BENEFICIOS = [
  ['caixa', 'Estoque sob controle', 'Saiba na hora o que está acabando.'],
  ['caminhao', 'Fornecedores organizados', 'Contatos e categorias em um só lugar.'],
  ['escudo', 'Acesso protegido', 'Cada pessoa entra com a própria conta.'],
]

// Uma tela só para Entrar e Criar conta
export default function Acesso({ criar = false }) {
  const navegar = useNavigate()
  const { state } = useLocation()
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [aviso] = useAviso(state?.aviso)

  async function enviar(evento) {
    evento.preventDefault()
    const dados = Object.fromEntries(new FormData(evento.target))
    setErro('')
    setEnviando(true)
    try {
      if (criar) {
        await api.post('/auth/registrar', dados)
        navegar('/entrar', { state: { aviso: 'Conta criada. Agora é só entrar.' } })
      } else {
        const resposta = await api.post('/auth/login', dados)
        localStorage.setItem('token', resposta.data.token)
        navegar('/produtos')
      }
    } catch (falha) {
      setErro(mensagemDeErro(falha))
      setEnviando(false)
    }
  }

  return (
    <div className="acesso">
      <section className="vitrine">
        <Marca />
        <h1>Seu negócio em ordem, do fornecedor à prateleira.</h1>
        <ul>
          {BENEFICIOS.map(([icone, titulo, texto]) => (
            <li key={titulo}>
              <span><Icone nome={icone} /></span>
              <div><strong>{titulo}</strong><p>{texto}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <section className="formulario">
        <form onSubmit={enviar}>
          <h2>{criar ? 'Criar conta' : 'Entrar'}</h2>
          <p className="apoio">{criar ? 'Leva menos de um minuto.' : 'Acesse o seu painel.'}</p>

          {criar && <label>Nome<input name="nome" autoComplete="name" required /></label>}
          <label>E-mail<input name="email" type="email" autoComplete="email" required /></label>
          <label>Senha
            <input name="senha" type="password" required minLength={criar ? 6 : undefined}
              autoComplete={criar ? 'new-password' : 'current-password'} />
          </label>

          {erro && <p className="erro" role="alert">{erro}</p>}
          <button className="botao" disabled={enviando}>
            {enviando ? 'Aguarde…' : criar ? 'Criar conta' : 'Entrar'}
          </button>

          <p className="troca">
            {criar ? 'Já tem conta? ' : 'Ainda não tem conta? '}
            <Link to={criar ? '/entrar' : '/criar-conta'}>{criar ? 'Entrar' : 'Criar conta'}</Link>
          </p>
        </form>
      </section>
      {aviso}
    </div>
  )
}
