import type { WritingDictionary } from "./types";

const pt: WritingDictionary = {
  topics: {
    title: "Temas",
    description: "Explore artigos e notas por tema.",
    back: "Voltar aos temas",
    about: "artigos e notas.",
  },
  "page-title": "Escrita",
  "page-description": "Artigos e notas sobre temas pelos quais sou apaixonado.",
  "back-to-index": "Voltar para Escrita",
  "draft-label": "Rascunho",
  "filter-label": "Filtrar por tipo",
  "filter-all": "Tudo",
  kinds: {
    article: {
      plural: "Artigos",
      singular: "Artigo",
      description: "Textos mais longos e completos sobre temas pelos quais sou apaixonado.",
      empty: "Nenhum artigo ainda",
    },
    note: {
      plural: "Notas",
      singular: "Nota",
      description: "Notas curtas: uma ideia cada, escrita enquanto ainda está fresca.",
      empty: "Nenhuma nota ainda",
    },
  },
  "reading-time": "min de leitura",
  series: {
    label: "Série",
    plural: "Séries",
    description: "Artigos que fazem parte de um mesmo conjunto, na ordem de leitura.",
    empty: "Nenhuma série ainda",
    "back-to-index": "Voltar para todas as séries",
    part: "Parte",
    of: "de",
    parts: "partes",
    "reading-order": "Ordem de leitura",
    overview: "Sobre esta série",
    planned: "Planejado",
    continue: "Continuar a série",
    next: "A seguir na série",
    "coming-next": "Próxima parte planejada",
    end: "Fim da série",
  },
  "empty-state": {
    title: "Nada por aqui ainda",
    description: "Os primeiros textos ainda estão sendo escritos. Em breve haverá algo para ler aqui.",
  },
};

export default pt;
