import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { api, mensagemDeErro } from '../api.js'
import { Carregando, Dialogo, Icone, useAviso, Vazio } from '../ui.jsx'

const reais = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

// Para a busca ignorar maiúsculas e acentos
const simples = (texto) => texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

function Estoque({ quantidade }) {
  const cor = quantidade === 0 ? 'vermelho' : quantidade < 10 ? 'ambar' : 'verde'
  return <span className={`selo ${cor}`}>{quantidade === 0 ? 'Sem estoque' : `${quantidade} un.`}</span>
}

export default function Produtos() {
  const [produtos, setProdutos] = useState(null)
  const [erro, setErro] = useState('')
  const [busca, setBusca] = useState('')
  const [criando, setCriando] = useState(false)
  const [excluindo, setExcluindo] = useState(null)
  const [aviso, avisar] = useAviso()

  function carregar() {
    return api.get('/produtos')
      .then((r) => { setProdutos(r.data); setErro('') })
      .catch((falha) => setErro(mensagemDeErro(falha)))
  }

  useEffect(() => { carregar() }, [])

  async function excluir() {
    const { id } = excluindo
    setExcluindo(null)
    try {
      await api.delete(`/produtos/${id}`)
      await carregar()
      avisar('Produto excluído.')
    } catch (falha) {
      setErro(mensagemDeErro(falha))
    }
  }

  const lista = produtos ?? []
  const termo = simples(busca)
  const filtrados = lista.filter((p) =>
    simples(`${p.nome} ${p.fornecedorNome} ${p.categoria ?? ''}`).includes(termo))

  const indicadores = [
    ['caixa', 'Produtos cadastrados', lista.length],
    ['moeda', 'Valor total em estoque', reais.format(lista.reduce((soma, p) => soma + p.preco * p.estoque, 0))],
    ['alerta', 'Sem estoque', lista.filter((p) => p.estoque === 0).length],
  ]

  const botaoNovo = (
    <button type="button" className="botao" onClick={() => setCriando(true)}>
      <Icone nome="mais" />Novo produto
    </button>
  )

  return (
    <>
      <div className="topo">
        <div><h1>Produtos</h1><p className="apoio">Acompanhe o seu catálogo e o estoque.</p></div>
        {botaoNovo}
      </div>

      {erro && <p className="erro" role="alert">{erro}</p>}

      {!produtos ? (!erro && <Carregando />) : (
        <>
          <div className="indicadores">
            {indicadores.map(([icone, rotulo, valor]) => (
              <div className="cartao indicador" key={rotulo}>
                <span><Icone nome={icone} /></span>
                <div><small>{rotulo}</small><strong>{valor}</strong></div>
              </div>
            ))}
          </div>

          {lista.length === 0 ? (
            <Vazio icone="caixa" titulo="Nenhum produto ainda" texto="Cadastre o primeiro item do seu catálogo.">
              {botaoNovo}
            </Vazio>
          ) : (
            <>
              <label className="busca">
                <Icone nome="busca" />
                <input type="search" placeholder="Buscar produto" aria-label="Buscar produtos"
                  value={busca} onChange={(e) => setBusca(e.target.value)} />
              </label>

              <ul className="lista cartao">
                {filtrados.map((p) => (
                  <li key={p.id}>
                    <div className="principal"><strong>{p.nome}</strong><small>{p.fornecedorNome}</small></div>
                    <div className="categoria">{p.categoria && <span className="etiqueta">{p.categoria}</span>}</div>
                    <div className="preco">{reais.format(p.preco)}</div>
                    <div className="estoque"><Estoque quantidade={p.estoque} /></div>
                    <button type="button" className="botao-icone perigo" onClick={() => setExcluindo(p)}
                      aria-label={`Excluir ${p.nome}`}>
                      <Icone nome="lixeira" />
                    </button>
                  </li>
                ))}
                {filtrados.length === 0 && <li className="nada">Nenhum produto encontrado para “{busca}”.</li>}
              </ul>
            </>
          )}
        </>
      )}

      {criando && (
        <NovoProduto
          aoFechar={() => setCriando(false)}
          aoSalvar={() => { setCriando(false); carregar(); avisar('Produto cadastrado.') }}
        />
      )}

      {excluindo && (
        <Dialogo titulo="Excluir produto" className="confirmacao" aoFechar={() => setExcluindo(null)}>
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

function NovoProduto({ aoFechar, aoSalvar }) {
  const [fornecedores, setFornecedores] = useState(null)
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  useEffect(() => {
    api.get('/fornecedores')
      .then((r) => setFornecedores(r.data))
      .catch((falha) => setErro(mensagemDeErro(falha)))
  }, [])

  async function salvar(evento) {
    evento.preventDefault()
    const dados = Object.fromEntries(new FormData(evento.target))
    setErro('')
    setEnviando(true)
    try {
      await api.post('/produtos', {
        ...dados,
        preco: Number(dados.preco),
        estoque: Number(dados.estoque),
        fornecedorId: Number(dados.fornecedorId),
      })
      aoSalvar()
    } catch (falha) {
      setErro(mensagemDeErro(falha))
      setEnviando(false)
    }
  }

  return (
    <Dialogo titulo="Novo produto" aoFechar={aoFechar}>
      <form onSubmit={salvar}>
        <label>Nome<input name="nome" required /></label>
        <div className="dupla">
          <label>Preço (R$)<input name="preco" type="number" min="0.01" step="0.01" required /></label>
          <label>Estoque<input name="estoque" type="number" min="0" step="1" required /></label>
        </div>
        <label>Categoria<input name="categoria" /></label>
        <label>Fornecedor
          <select name="fornecedorId" required defaultValue="">
            <option value="" disabled>{fornecedores ? 'Escolha um fornecedor' : 'Carregando…'}</option>
            {fornecedores?.map((f) => <option key={f.id} value={f.id}>{f.nome}</option>)}
          </select>
        </label>
        {fornecedores?.length === 0 && (
          <p className="apoio">Nenhum fornecedor cadastrado. <Link to="/fornecedores">Cadastre um primeiro.</Link></p>
        )}
        {erro && <p className="erro" role="alert">{erro}</p>}
        <button className="botao" disabled={enviando}>{enviando ? 'Salvando…' : 'Cadastrar produto'}</button>
      </form>
    </Dialogo>
  )
}
