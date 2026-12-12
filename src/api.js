import axios from 'axios'

export const api = axios.create({ baseURL: '/api' })

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// 401 fora da tela Entrar: o token venceu ou é inválido
api.interceptors.response.use(undefined, (erro) => {
  if (erro.response?.status === 401 && window.location.pathname !== '/entrar') {
    localStorage.removeItem('token')
    window.location.assign('/entrar')
  }
  return Promise.reject(erro)
})

// Usadas quando a API responde sem mensagem
const FRASES = {
  401: 'E-mail ou senha inválidos.',
  404: 'Registro não encontrado. Atualize a página e tente de novo.',
  409: 'Este e-mail já está cadastrado.',
}

export function mensagemDeErro(erro) {
  if (!erro.response) return 'Não foi possível falar com o servidor.'

  const { status, data } = erro.response
  if (data?.mensagem) return data.mensagem
  if (data?.message) return data.message
  // Validação da API: { campo: "mensagem" }
  if (status === 400 && typeof data === 'object' && !data.status) {
    const mensagens = Object.values(data)
    if (mensagens.length) return mensagens.join(' · ')
  }
  return FRASES[status] ?? 'Algo deu errado. Tente novamente em instantes.'
}
