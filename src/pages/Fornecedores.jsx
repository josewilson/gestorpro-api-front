import { useEffect, useState } from 'react'
import { api, mensagemDeErro } from '../api.js'
import { Carregando, Dialogo, Icone, iniciais, useAviso, Vazio } from '../ui.jsx'

export default function Fornecedores() {
  const [fornecedores, setFornecedores] = useState(null)
  const [erro, setErro] = useState('')
  const [criando, setCriando] = useState(false)
  const [aviso, avisar] = useAviso()

  function carregar() {
    return api.get('/fornecedores')
      .then((r) => { setFornecedores(r.data); setErro('') })
      .catch((falha) => setErro(mensagemDeErro(falha)))
  }

  useEffect(() => { carregar() }, [])

  const botaoNovo = (
    <button type="button" className="botao" onClick={() => setCriando(true)}>
      <Icone nome="mais" />Novo fornecedor
    </button>
  )

  return (
    <>
      <div className="topo">
        <div><h1>Fornecedores</h1><p className="apoio">Quem abastece o seu negócio.</p></div>
        {botaoNovo}
      </div>

      {erro && <p className="erro" role="alert">{erro}</p>}

      {!fornecedores ? (!erro && <Carregando />) : fornecedores.length === 0 ? (
        <Vazio icone="caminhao" titulo="Nenhum fornecedor ainda" texto="Cadastre um fornecedor para começar a lançar produtos.">
          {botaoNovo}
        </Vazio>
      ) : (
        <div className="grade">
          {fornecedores.map((f) => (
            <article className="cartao fornecedor" key={f.id}>
              <header>
                <span className="avatar">{iniciais(f.nome)}</span>
                <div><h2>{f.nome}</h2><small>{f.cnpj}</small></div>
              </header>
              <footer>
                <span className="etiqueta">{f.categoria}</span>
                {f.telefone && <span className="telefone"><Icone nome="telefone" tamanho={16} />{f.telefone}</span>}
              </footer>
            </article>
          ))}
        </div>
      )}

      {criando && (
        <NovoFornecedor
          aoFechar={() => setCriando(false)}
          aoSalvar={() => { setCriando(false); carregar(); avisar('Fornecedor cadastrado.') }}
        />
      )}
      {aviso}
    </>
  )
}

function NovoFornecedor({ aoFechar, aoSalvar }) {
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function salvar(evento) {
    evento.preventDefault()
    const dados = Object.fromEntries(new FormData(evento.target))
    setErro('')
    setEnviando(true)
    try {
      await api.post('/fornecedores', dados)
      aoSalvar()
    } catch (falha) {
      setErro(mensagemDeErro(falha))
      setEnviando(false)
    }
  }

  // A API não valida fornecedor: o formulário exige. O pattern barra campo só com espaços.
  return (
    <Dialogo titulo="Novo fornecedor" aoFechar={aoFechar}>
      <form onSubmit={salvar}>
        <label>Nome<input name="nome" required pattern=".*\S.*" /></label>
        <label>CNPJ<input name="cnpj" required pattern=".*\S.*" placeholder="00.000.000/0000-00" /></label>
        <label>Categoria<input name="categoria" required pattern=".*\S.*" /></label>
        <label>Telefone<input name="telefone" type="tel" /></label>
        {erro && <p className="erro" role="alert">{erro}</p>}
        <button className="botao" disabled={enviando}>{enviando ? 'Salvando…' : 'Cadastrar fornecedor'}</button>
      </form>
    </Dialogo>
  )
}
