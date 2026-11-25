
import type { AnimalComInstituicao } from "@/types";

import dog1 from "@/assets/animal-dog-1.jpg";
import dog2 from "@/assets/animal-dog-2.jpg";
import cat1 from "@/assets/animal-cat-1.jpg";
import cat2 from "@/assets/animal-cat-2.jpg";

const instituicao = {
  id_instituicao: 1,
  cnpj: "12345678000199",
  razao_social: "Abrigo Patas Unidas",
  endereco: "Rua das Flores, 100 - São Paulo, SP",
  foto: null,
};

export const MOCK_ANIMAIS: AnimalComInstituicao[] = [
  {
    id_animal: 1,
    tipo: "CACHORRO",
    raca: "SRD",
    data_nascimento: "2023-11-21T00:00:00.000Z",
    detalhes: "Brincalhão, adora passeios e se dá bem com crianças.",
    foto: dog1,
    id_instituicao: 1,
    instituicao,
  },
  {
    id_animal: 2,
    tipo: "GATO",
    raca: "SRD",
    data_nascimento: "2024-11-21T00:00:00.000Z",
    detalhes: "Calma e observadora. Ideal para apartamento.",
    foto: cat1,
    id_instituicao: 1,
    instituicao,
  },
  {
    id_animal: 3,
    tipo: "CACHORRO",
    raca: "SRD",
    data_nascimento: "2026-07-21T00:00:00.000Z",
    detalhes: "Filhote curioso, cheio de energia e muito carinhoso.",
    foto: dog2,
    id_instituicao: 1,
    instituicao,
  },
  {
    id_animal: 4,
    tipo: "GATO",
    raca: "SRD",
    data_nascimento: "2021-11-21T00:00:00.000Z",
    detalhes: "Dorminhoca e companheira. Gosta de colo no fim do dia.",
    foto: cat2,
    id_instituicao: 1,
    instituicao,
  },
  {
    id_animal: 5,
    tipo: "CACHORRO",
    raca: "SRD",
    data_nascimento: "2020-11-21T00:00:00.000Z",
    detalhes: "Tranquilo e leal. Precisa de quintal para se exercitar.",
    foto: dog1,
    id_instituicao: 1,
    instituicao,
  },
  {
    id_animal: 6,
    tipo: "GATO",
    raca: "SRD",
    data_nascimento: "2025-11-21T00:00:00.000Z",
    detalhes: "Sociável, convive bem com outros gatos.",
    foto: cat1,
    id_instituicao: 1,
    instituicao,
  },
];
