
import type {
  AdotanteMatch,
  AnimalMatch,
  SolicitacaoAdocao,
} from "@/types";

import { MOCK_ANIMAIS } from "./animais";
import { MOCK_USUARIOS } from "./usuarios";

const buscarAnimal = (id_animal: number): AnimalMatch => {
  const animal = MOCK_ANIMAIS.find(
    (item) => item.id_animal === id_animal
  );

  if (!animal) {
    throw new Error(`Animal ${id_animal} não encontrado.`);
  }

  return {
    id_animal: animal.id_animal,
    raca: animal.raca,
    tipo: animal.tipo,
    data_nascimento: animal.data_nascimento,
    detalhes: animal.detalhes,
    foto: animal.foto,
    id_instituicao: animal.id_instituicao,
  };
};

const marina: AdotanteMatch = {
  id_adotante: 1,
  cpf: "12345678901",
  nome: MOCK_USUARIOS.ADOTANTE.nome,
  endereco: "Rua das Flores, 100",
  tipo_residencia: "APARTAMENTO",
  possui_animais: true,
  quantidade_animais: 1,
  tipos_animais: "Gato",
  id_usuario: MOCK_USUARIOS.ADOTANTE.id_usuario,
};

const rafael: AdotanteMatch = {
  id_adotante: 2,
  cpf: "23456789012",
  nome: "Rafael Lima",
  endereco: "Avenida Central, 250",
  tipo_residencia: "CASA",
  possui_animais: true,
  quantidade_animais: 1,
  tipos_animais: "Cachorro",
  id_usuario: 4,
};

const juliana: AdotanteMatch = {
  id_adotante: 3,
  cpf: "34567890123",
  nome: "Juliana Alves",
  endereco: "Rua das Palmeiras, 50",
  tipo_residencia: "CHACARA",
  possui_animais: false,
  quantidade_animais: 0,
  tipos_animais: null,
  id_usuario: 5,
};

export const MOCK_SOLICITACOES: SolicitacaoAdocao[] = [
  {
    id_match: 1,
    id_adotante: marina.id_adotante,
    id_animal: 2,
    data_pedido: "2026-11-18T14:20:00.000Z",
    status: "PENDENTE",
    adotante: marina,
    animal: buscarAnimal(2),
  },
  {
    id_match: 2,
    id_adotante: marina.id_adotante,
    id_animal: 1,
    data_pedido: "2026-11-10T09:05:00.000Z",
    status: "APROVADO",
    adotante: marina,
    animal: buscarAnimal(1),
  },
  {
    id_match: 3,
    id_adotante: rafael.id_adotante,
    id_animal: 3,
    data_pedido: "2026-11-19T18:40:00.000Z",
    status: "PENDENTE",
    adotante: rafael,
    animal: buscarAnimal(3),
  },
  {
    id_match: 4,
    id_adotante: juliana.id_adotante,
    id_animal: 5,
    data_pedido: "2026-11-02T11:15:00.000Z",
    status: "CANCELADO",
    adotante: juliana,
    animal: buscarAnimal(5),
  },
];
