export interface Moto {
  id: string
  nome: string
  marca: string
  modelo: string
  ano: number
  preco: number
  disponivel: boolean
}

export interface Usuario {
  id: string
  nome: string
  email: string
}

export interface Reserva {
  id: string
  motoId: string
  usuarioId: string
  dataInicio: string
  dataFim: string
  status: 'pendente' | 'confirmada' | 'cancelada'
}
