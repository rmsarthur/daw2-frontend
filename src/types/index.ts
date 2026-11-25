

export interface Instituicao {
  id_instituicao: number;
  cnpj: string;
  razao_social: string;
  endereco: string;
  foto: string | null;
}

export interface Animal {
  id_animal: number;
  raca: string | null;
  tipo: string;
  data_nascimento: string | null;
  detalhes: string | null;
  foto: string | null;
  id_instituicao: number;
}

export interface AnimalComInstituicao extends Animal {
  instituicao: Instituicao;
}

export type Perfil = "ADMIN" | "INSTITUICAO" | "ADOTANTE";

export interface Usuario {
  id_usuario: number;
  id_adotante: number | null;
  id_instituicao: number | null;
  nome: string;
  email: string;
  tipo: Perfil;
}

export interface LoginRequest {
  email: string;
  senha: string;
}

export interface LoginResponse {
  token: string;
  usuario: Usuario;
}

export type StatusSolicitacao =
  | "PENDENTE"
  | "EM_ANDAMENTO"
  | "APROVADO"
  | "CANCELADO";

export type TipoResidencia =
  | "CASA"
  | "APARTAMENTO"
  | "CHACARA"
  | "OUTRO";

export interface AdotanteMatch {
  id_adotante: number;
  cpf: string;
  nome: string;
  endereco: string;
  tipo_residencia: TipoResidencia;
  possui_animais: boolean;
  quantidade_animais: number;
  tipos_animais: string | null;
  id_usuario: number | null;
}

export type AnimalMatch = Animal;

export interface SolicitacaoAdocao {
  id_match: number;
  id_adotante: number;
  id_animal: number;
  data_pedido: string;
  status: StatusSolicitacao;
  adotante: AdotanteMatch;
  animal: AnimalMatch;
}

export interface CriarSolicitacaoRequest {
  id_animal: number;
}

export interface AtualizarStatusSolicitacaoRequest {
  status: StatusSolicitacao;
}
