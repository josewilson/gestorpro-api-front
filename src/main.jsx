import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import Layout from './Layout.jsx'
import Acesso from './pages/Acesso.jsx'
import Clientes from './pages/Clientes.jsx'
import Fornecedores from './pages/Fornecedores.jsx'
import Produtos from './pages/Produtos.jsx'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/entrar" element={<Acesso key="entrar" />} />
      <Route path="/criar-conta" element={<Acesso key="criar" criar />} />
      <Route element={<Layout />}>
        <Route path="/produtos" element={<Produtos />} />
        <Route path="/fornecedores" element={<Fornecedores />} />
        <Route path="/clientes" element={<Clientes />} />
      </Route>
      <Route path="*" element={<Navigate to="/produtos" replace />} />
    </Routes>
  </BrowserRouter>,
)
