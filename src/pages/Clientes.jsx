import { useEffect, useState } from 'react'
import { api, mensagemDeErro } from '../api.js'
import { Carregando, Dialogo, Icone, iniciais, useAviso, Vazio } from '../ui.jsx'

export default function Clientes() {
  const [clientes, setClientes] = useState(null)
  const [erro, setErro] = useState('')
  const [busca, setBusca] = useState('')
  const [editando, setEditando] = useState(null) // {} = novo cliente
  const [excluindo, setExcluindo] = useState(null)
  const [aviso, avisar] = useAviso()

  function carregar() {
    return api.get('/clientes')
      .then((r) => { setClientes(r.data); setErro('') })
      .catch((falha) => setErro(mensagemDeErro(falha)))
  }

  useEffect(() => { carregar() }, [])

  async function excluir() {
    const { id } = excluindo
    setExcluindo(null)
    try {
      await api.delete(`/clientes/${id}`)
      await carregar()
      avisar('Cliente excluído.')
    } catch (falha) {
      setErro(mensagemDeErro(falha))
    }
  }

  const termo = busca.toLowerCase()
  const filtrados = (clientes ?? []).filter((c) =>
    `${c.nome} ${c.documento} ${c.email ?? ''}`.toLowerCase().includes(termo))

  const botaoNovo = (
    <button type="button" className="botao" onClick={() => setEditando({})}>
      <Icone nome="mais" />Novo cliente
    </button>
  )

  return (
    <>
      <div className="topo">
        <div><h1>Clientes</h1><p className="apoio">Quem compra de você.</p></div>
        {botaoNovo}
      </div>

      {erro && <p className="erro" role="alert">{erro}</p>}

      {!clientes ? (!erro && <Carregando />) : clientes.length === 0 ? (
        <Vazio icone="pessoas" titulo="Nenhum cliente ainda" texto="Cadastre o seu primeiro cliente.">
          {botaoNovo}
        </Vazio>
      ) : (
        <>
          <label className="busca">
            <Icone nome="busca" />
            <input type="search" placeholder="Buscar cliente" aria-label="Buscar clientes"
              value={busca} onChange={(e) => setBusca(e.target.value)} />
          </label>

          <div className="grade">
            {filtrados.map((c) => (
              <article className="cartao fornecedor" key={c.id}>
                <header>
                  <span className="avatar">{iniciais(c.nome)}</span>
                  <div><h2>{c.nome}</h2><small>{c.documento}</small></div>
                </header>
                <div className="contatos">
                  {c.email && <span>{c.email}</span>}
                  {c.telefone && <span className="telefone"><Icone nome="telefone" tamanho={16} />{c.telefone}</span>}
                </div>
                <footer className="acoes-cartao">
                  <button type="button" className="botao-icone" onClick={() => setEditando(c)}
                    aria-label={`Editar ${c.nome}`}>
                    <Icone nome="lapis" />
                  </button>
                  <button type="button" className="botao-icone perigo" onClick={() => setExcluindo(c)}
                    aria-label={`Excluir ${c.nome}`}>
                    <Icone nome="lixeira" />
                  </button>
                </footer>
              </article>
            ))}
          </div>
          {filtrados.length === 0 && <p className="apoio">Nenhum cliente encontrado para “{busca}”.</p>}
        </>
      )}

      {editando && (
        <FormularioCliente
          cliente={editando}
          aoFechar={() => setEditando(null)}
          aoSalvar={() => {
            avisar(editando.id ? 'Cliente atualizado.' : 'Cliente cadastrado.')
            setEditando(null)
            carregar()
          }}
        />
      )}

      {excluindo && (
        <Dialogo titulo="Excluir cliente" className="confirmacao" aoFechar={() => setExcluindo(null)}>
          <p>Excluir <strong>{excluindo.nome}</strong>? Essa ação não pode ser desfeita.</p>
          <div className="acoes">
            <button type="button" className="botao secundario" onClick={() => setExcluindo(null)}>Cancelar</button>
            <button type="button" className="botao vermelho" onClick={excluir}>Excluir</button>
          </div>
        </Dialogo>
      )}
      {aviso}
    </>
  )
}

function FormularioCliente({ cliente, aoFechar, aoSalvar }) {
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function salvar(evento) {
    evento.preventDefault()
    const dados = Object.fromEntries(new FormData(evento.target))
    setErro('')
    setEnviando(true)
    try {
      if (cliente.id) await api.put(`/clientes/${cliente.id}`, dados)
      else await api.post('/clientes', dados)
      aoSalvar()
    } catch (falha) {
      setErro(mensagemDeErro(falha))
      setEnviando(false)
    }
  }

  return (
    <Dialogo titulo={cliente.id ? 'Editar cliente' : 'Novo cliente'} aoFechar={aoFechar}>
      <form onSubmit={salvar}>
        <label>Nome<input name="nome" required pattern=".*\S.*" defaultValue={cliente.nome} /></label>
        <label>CPF ou CNPJ<input name="documento" required pattern=".*\S.*" defaultValue={cliente.documento} /></label>
        <label>E-mail<input name="email" type="email" defaultValue={cliente.email ?? ''} /></label>
        <label>Telefone<input name="telefone" type="tel" defaultValue={cliente.telefone ?? ''} /></label>
        {erro && <p className="erro" role="alert">{erro}</p>}
        <button className="botao" disabled={enviando}>
          {enviando ? 'Salvando…' : cliente.id ? 'Salvar alterações' : 'Cadastrar cliente'}
        </button>
      </form>
    </Dialogo>
  )
}
