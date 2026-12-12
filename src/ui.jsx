import { useEffect, useRef, useState } from 'react'

const DESENHOS = {
  pessoas: 'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21v-1a6 6 0 0114 0v1M16 3.5a4 4 0 010 7.5M18 14.5a6 6 0 014 5.5v1',
  lapis: 'M4 20h4L19 9l-4-4L4 16v4zM13 7l4 4',
  caixa: 'M21 8l-9-5-9 5v8l9 5 9-5V8zM3 8l9 5 9-5M12 13v8',
  caminhao: 'M3 6h11v10H3zM14 9h4l3 3v4h-7M7 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z',
  moeda: 'M12 21a9 9 0 100-18 9 9 0 000 18zM15 9c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .9-3 2.2 0 3 6 1.5 6 4.6 0 1.3-1.3 2.2-3 2.2-1.4 0-2.6-.6-3-1.6M12 6v1.5M12 16.5V18',
  alerta: 'M12 4l9 16H3L12 4zM12 10v4M12 17v.5',
  busca: 'M11 18a7 7 0 100-14 7 7 0 000 14zM16 16l4 4',
  mais: 'M12 5v14M5 12h14',
  lixeira: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
  sair: 'M9 4H5v16h4M16 8l4 4-4 4M20 12H9',
  fechar: 'M6 6l12 12M18 6L6 18',
  ok: 'M5 12l5 5 9-10',
  grafico: 'M4 4v16h16M8 16v-4M12 16V8M16 16v-7',
  escudo: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM9 12l2 2 4-4',
  telefone: 'M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2C10 21 3 14 3 6a2 2 0 012-2z',
}

export function Icone({ nome, tamanho = 20 }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={DESENHOS[nome]} />
    </svg>
  )
}

export function Marca() {
  return (
    <div className="marca">
      <span className="marca-simbolo"><Icone nome="grafico" /></span>
      GestorPRO
    </div>
  )
}

// Primeira letra do primeiro e do último nome
export const iniciais = (nome = '') =>
  nome.trim().split(/\s+/).filter((_, i, partes) => i === 0 || i === partes.length - 1)
    .map((parte) => parte.charAt(0)).join('').toUpperCase()

// <dialog> nativo: já traz foco preso, Esc para fechar e fundo escurecido
export function Dialogo({ titulo, aoFechar, className = 'painel', children }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current.open) ref.current.showModal()
  }, [])

  return (
    <dialog ref={ref} className={className} onClose={aoFechar} aria-label={titulo}>
      <header>
        <h2>{titulo}</h2>
        <button type="button" className="botao-icone" onClick={aoFechar} aria-label="Fechar">
          <Icone nome="fechar" />
        </button>
      </header>
      {children}
    </dialog>
  )
}

// Aviso verde que some sozinho
export function useAviso(inicial = '') {
  const [texto, setTexto] = useState(inicial)
  useEffect(() => {
    if (!texto) return
    const relogio = setTimeout(() => setTexto(''), 3500)
    return () => clearTimeout(relogio)
  }, [texto])

  const aviso = texto && (
    <div className="aviso" role="status"><Icone nome="ok" />{texto}</div>
  )
  return [aviso, setTexto]
}

export function Carregando() {
  return (
    <div className="carregando" aria-busy="true" aria-label="Carregando">
      <div className="bloco" /><div className="bloco" /><div className="bloco" />
    </div>
  )
}

export function Vazio({ icone, titulo, texto, children }) {
  return (
    <div className="vazio cartao">
      <span className="vazio-icone"><Icone nome={icone} tamanho={28} /></span>
      <h2>{titulo}</h2>
      <p>{texto}</p>
      {children}
    </div>
  )
}
