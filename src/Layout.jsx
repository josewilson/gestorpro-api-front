import { useEffect, useState } from 'react'
import { Navigate, NavLink, Outlet, useNavigate } from 'react-router'
import { api } from './api.js'
import { Icone, iniciais, Marca } from './ui.jsx'

export default function Layout() {
  const [usuario, setUsuario] = useState(null)
  const navegar = useNavigate()
  const temToken = Boolean(localStorage.getItem('token'))

  useEffect(() => {
    // O 401 é tratado no api.js; outros erros só deixam o nome em branco
    if (temToken) api.get('/auth/eu').then((r) => setUsuario(r.data)).catch(() => {})
  }, [temToken])

  if (!temToken) return <Navigate to="/entrar" replace />

  function sair() {
    localStorage.removeItem('token')
    navegar('/entrar')
  }

  return (
    <div className="app">
      <aside className="menu">
        <Marca />
        <nav>
          <NavLink to="/produtos"><Icone nome="caixa" />Produtos</NavLink>
          <NavLink to="/fornecedores"><Icone nome="caminhao" />Fornecedores</NavLink>
          <NavLink to="/clientes"><Icone nome="pessoas" />Clientes</NavLink>
        </nav>
        <div className="usuario">
          <span className="avatar">{iniciais(usuario?.nome)}</span>
          <div>
            <strong>{usuario?.nome}</strong>
            <small>{usuario?.email}</small>
          </div>
        </div>
        <button type="button" className="sair" onClick={sair}><Icone nome="sair" />Sair</button>
      </aside>
      <main><Outlet /></main>
    </div>
  )
}
