
export interface Usuario {
  id: number;
  user_id: string;
  nome_completo: string | null;
  unidade: string | null;
  bio: string | null;
  avatar_url: string | null;
  created_at: string;
}

export interface Categoria {
  id: number;
  categoria: string;
  created_at: string;
}

export interface Servico {
  id: number;
  criado_por: number;
  titulo: string;
  descricao: string;
  categoria: number;
  preco_estimado: string | null;
  foto_url: string | null;
  created_at: string;
  terceiro: boolean;
  eu_mesmo: boolean;
  whatsapp: string | null;
  preco_detalhe: string | null;
}

export interface Avaliacao {
  id: number;
  servico_id: number;
  autor_id: number;
  nota: number;
  comentario: string | null;
  created_at: string;
  autor?: Usuario;
}

export interface ServicoDestaque extends Servico {
  media_estrelas: number;
  total_avaliacoes: number;
  prestador_nome: string;
  prestador_avatar: string | null;
}

export interface Favorito {
  id: number;
  usuario_id: number;
  servico_id: number;
  created_at: string;
}

export interface Mensagem {
  id: number;
  remetente_id: number;
  destinatario_id: number;
  texto: string;
  created_at: string;
}
