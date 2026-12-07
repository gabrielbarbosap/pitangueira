// Modelos de projeto: estruturas de orçamento prontas (etapas + itens) para o arquiteto
// começar uma obra sem partir de uma folha em branco. Os valores vêm zerados de propósito —
// o que o modelo entrega é a ESTRUTURA (etapas e itens na ordem certa); o arquiteto só ajusta
// quantidades e preços. É o motor do setup inicial do "Novo projeto".
import type { Item } from "./types";

/** Ícone desenhado no card do modelo (SVG definido no componente do wizard). */
export type IconeModelo = "apartamento" | "banheiro" | "cozinha" | "casa";

interface EtapaModelo {
  nome: string;
  /** Ambiente padrão dos itens desta etapa (vazio = geral/o ambiente padrão do modelo). */
  ambiente?: string;
  itens: { descricao: string; unidade?: string; quantidade?: number }[];
}

export interface Modelo {
  id: string;
  /** Nome exibido e sugerido como nome do projeto. */
  nome: string;
  /** Uma linha curta, para o card. */
  tagline: string;
  icone: IconeModelo;
  /** Ambiente padrão de todos os itens (modelos de um cômodo só). Vazio nos modelos gerais. */
  ambientePadrao?: string;
  etapas: EtapaModelo[];
}

export const MODELOS: Modelo[] = [
  {
    id: "apartamento",
    nome: "Reforma de apartamento",
    tagline: "A reforma completa, de demolição à limpeza final.",
    icone: "apartamento",
    etapas: [
      {
        nome: "Serviços preliminares e demolição",
        itens: [
          { descricao: "Remoção de pisos e revestimentos", unidade: "m²" },
          { descricao: "Demolição de alvenaria", unidade: "m²" },
          { descricao: "Retirada de louças e metais", unidade: "vb" },
          { descricao: "Remoção de entulho", unidade: "vb" },
        ],
      },
      {
        nome: "Alvenaria e vedações",
        itens: [
          { descricao: "Levantamento de paredes", unidade: "m²" },
          { descricao: "Fechamento de vãos", unidade: "vb" },
          { descricao: "Contrapiso", unidade: "m²" },
        ],
      },
      {
        nome: "Instalações hidráulicas",
        itens: [
          { descricao: "Pontos de água fria e quente", unidade: "pt" },
          { descricao: "Pontos de esgoto", unidade: "pt" },
          { descricao: "Registros e tubulação", unidade: "vb" },
        ],
      },
      {
        nome: "Instalações elétricas",
        itens: [
          { descricao: "Pontos de tomada e interruptor", unidade: "pt" },
          { descricao: "Pontos de iluminação", unidade: "pt" },
          { descricao: "Quadro de distribuição", unidade: "un" },
          { descricao: "Cabeamento", unidade: "vb" },
        ],
      },
      {
        nome: "Revestimentos",
        itens: [
          { descricao: "Piso", unidade: "m²" },
          { descricao: "Revestimento de parede", unidade: "m²" },
          { descricao: "Rodapé", unidade: "m" },
          { descricao: "Rejunte", unidade: "vb" },
        ],
      },
      {
        nome: "Forro e gesso",
        itens: [
          { descricao: "Forro de gesso", unidade: "m²" },
          { descricao: "Sanca e molduras", unidade: "m" },
        ],
      },
      {
        nome: "Pintura",
        itens: [
          { descricao: "Massa corrida e lixamento", unidade: "m²" },
          { descricao: "Pintura de paredes", unidade: "m²" },
          { descricao: "Pintura de teto", unidade: "m²" },
          { descricao: "Esmalte em esquadrias", unidade: "vb" },
        ],
      },
      {
        nome: "Esquadrias e vidros",
        itens: [
          { descricao: "Portas internas", unidade: "un" },
          { descricao: "Fechaduras e dobradiças", unidade: "vb" },
          { descricao: "Vidros e espelhos", unidade: "m²" },
        ],
      },
      {
        nome: "Louças, metais e bancadas",
        itens: [
          { descricao: "Louças sanitárias", unidade: "un" },
          { descricao: "Metais e torneiras", unidade: "un" },
          { descricao: "Bancadas", unidade: "m" },
          { descricao: "Cubas", unidade: "un" },
        ],
      },
      {
        nome: "Marcenaria",
        itens: [
          { descricao: "Armários sob medida", unidade: "vb" },
          { descricao: "Instalação e ferragens", unidade: "vb" },
        ],
      },
      {
        nome: "Limpeza final",
        itens: [{ descricao: "Limpeza pós-obra", unidade: "vb" }],
      },
    ],
  },
  {
    id: "banheiro",
    nome: "Reforma de banheiro",
    tagline: "Tudo do banheiro, da impermeabilização ao box.",
    icone: "banheiro",
    ambientePadrao: "Banheiro",
    etapas: [
      {
        nome: "Demolição",
        itens: [
          { descricao: "Remoção de revestimentos", unidade: "m²" },
          { descricao: "Retirada de louças e metais", unidade: "vb" },
          { descricao: "Remoção de entulho", unidade: "vb" },
        ],
      },
      {
        nome: "Impermeabilização",
        itens: [{ descricao: "Impermeabilização de piso e box", unidade: "m²" }],
      },
      {
        nome: "Instalações hidráulicas",
        itens: [
          { descricao: "Pontos de água", unidade: "pt" },
          { descricao: "Ponto de esgoto e ralo", unidade: "pt" },
          { descricao: "Registros", unidade: "vb" },
        ],
      },
      {
        nome: "Instalações elétricas",
        itens: [
          { descricao: "Pontos de tomada e interruptor", unidade: "pt" },
          { descricao: "Ponto de iluminação e chuveiro", unidade: "pt" },
        ],
      },
      {
        nome: "Revestimentos",
        itens: [
          { descricao: "Piso", unidade: "m²" },
          { descricao: "Revestimento de parede", unidade: "m²" },
          { descricao: "Rejunte", unidade: "vb" },
        ],
      },
      {
        nome: "Louças e metais",
        itens: [
          { descricao: "Vaso sanitário", unidade: "un" },
          { descricao: "Cuba e bancada", unidade: "un" },
          { descricao: "Torneira e misturador", unidade: "un" },
          { descricao: "Chuveiro e ducha", unidade: "un" },
          { descricao: "Acessórios (toalheiro, papeleira)", unidade: "vb" },
        ],
      },
      {
        nome: "Esquadrias e box",
        itens: [
          { descricao: "Porta", unidade: "un" },
          { descricao: "Box de vidro", unidade: "un" },
          { descricao: "Espelho", unidade: "un" },
        ],
      },
      {
        nome: "Pintura",
        itens: [
          { descricao: "Forro e teto", unidade: "m²" },
          { descricao: "Pintura", unidade: "m²" },
        ],
      },
      {
        nome: "Limpeza final",
        itens: [{ descricao: "Limpeza pós-obra", unidade: "vb" }],
      },
    ],
  },
  {
    id: "cozinha",
    nome: "Reforma de cozinha",
    tagline: "Hidráulica, elétrica, bancada e marcenaria no lugar.",
    icone: "cozinha",
    ambientePadrao: "Cozinha",
    etapas: [
      {
        nome: "Demolição",
        itens: [
          { descricao: "Remoção de revestimentos e bancada", unidade: "m²" },
          { descricao: "Remoção de entulho", unidade: "vb" },
        ],
      },
      {
        nome: "Instalações hidráulicas",
        itens: [
          { descricao: "Pontos de água", unidade: "pt" },
          { descricao: "Ponto de esgoto", unidade: "pt" },
          { descricao: "Ponto de gás", unidade: "pt" },
        ],
      },
      {
        nome: "Instalações elétricas",
        itens: [
          { descricao: "Pontos de tomada", unidade: "pt" },
          { descricao: "Pontos de iluminação", unidade: "pt" },
          { descricao: "Ponto 220V (forno, cooktop)", unidade: "pt" },
        ],
      },
      {
        nome: "Revestimentos",
        itens: [
          { descricao: "Piso", unidade: "m²" },
          { descricao: "Revestimento de parede e frontão", unidade: "m²" },
          { descricao: "Rejunte", unidade: "vb" },
        ],
      },
      {
        nome: "Bancada e marcenaria",
        itens: [
          { descricao: "Bancada em pedra", unidade: "m" },
          { descricao: "Cuba", unidade: "un" },
          { descricao: "Armários sob medida", unidade: "vb" },
          { descricao: "Instalação", unidade: "vb" },
        ],
      },
      {
        nome: "Louças e metais",
        itens: [
          { descricao: "Torneira e misturador", unidade: "un" },
          { descricao: "Coifa", unidade: "un" },
        ],
      },
      {
        nome: "Pintura",
        itens: [
          { descricao: "Forro e teto", unidade: "m²" },
          { descricao: "Pintura", unidade: "m²" },
        ],
      },
      {
        nome: "Limpeza final",
        itens: [{ descricao: "Limpeza pós-obra", unidade: "vb" }],
      },
    ],
  },
  {
    id: "casa",
    nome: "Construção do zero",
    tagline: "Casa nova, da fundação à chave na mão.",
    icone: "casa",
    etapas: [
      {
        nome: "Serviços preliminares",
        itens: [
          { descricao: "Limpeza do terreno", unidade: "vb" },
          { descricao: "Instalação do canteiro", unidade: "vb" },
          { descricao: "Locação da obra", unidade: "vb" },
        ],
      },
      {
        nome: "Fundação",
        itens: [
          { descricao: "Escavação", unidade: "m³" },
          { descricao: "Sapatas e baldrames", unidade: "vb" },
          { descricao: "Impermeabilização de fundação", unidade: "vb" },
        ],
      },
      {
        nome: "Estrutura",
        itens: [
          { descricao: "Pilares e vigas", unidade: "vb" },
          { descricao: "Lajes", unidade: "m²" },
          { descricao: "Concreto e armação", unidade: "vb" },
        ],
      },
      {
        nome: "Alvenaria",
        itens: [
          { descricao: "Paredes externas", unidade: "m²" },
          { descricao: "Paredes internas", unidade: "m²" },
          { descricao: "Vergas e contravergas", unidade: "vb" },
        ],
      },
      {
        nome: "Cobertura",
        itens: [
          { descricao: "Estrutura do telhado", unidade: "m²" },
          { descricao: "Telhas", unidade: "m²" },
          { descricao: "Calhas e rufos", unidade: "m" },
        ],
      },
      {
        nome: "Instalações hidráulicas",
        itens: [
          { descricao: "Tubulação de água", unidade: "vb" },
          { descricao: "Esgoto e drenagem", unidade: "vb" },
          { descricao: "Caixa d'água", unidade: "un" },
        ],
      },
      {
        nome: "Instalações elétricas",
        itens: [
          { descricao: "Entrada de energia", unidade: "vb" },
          { descricao: "Pontos elétricos", unidade: "pt" },
          { descricao: "Quadro de distribuição", unidade: "un" },
        ],
      },
      {
        nome: "Revestimentos",
        itens: [
          { descricao: "Reboco", unidade: "m²" },
          { descricao: "Contrapiso", unidade: "m²" },
          { descricao: "Pisos", unidade: "m²" },
          { descricao: "Revestimentos de parede", unidade: "m²" },
        ],
      },
      {
        nome: "Esquadrias",
        itens: [
          { descricao: "Portas", unidade: "un" },
          { descricao: "Janelas", unidade: "un" },
          { descricao: "Vidros", unidade: "m²" },
        ],
      },
      {
        nome: "Pintura",
        itens: [
          { descricao: "Massa e selador", unidade: "m²" },
          { descricao: "Pintura externa", unidade: "m²" },
          { descricao: "Pintura interna", unidade: "m²" },
        ],
      },
      {
        nome: "Acabamentos",
        itens: [
          { descricao: "Louças e metais", unidade: "vb" },
          { descricao: "Bancadas", unidade: "m" },
          { descricao: "Marcenaria", unidade: "vb" },
        ],
      },
      {
        nome: "Limpeza final",
        itens: [{ descricao: "Limpeza pós-obra", unidade: "vb" }],
      },
    ],
  },
];

export function getModelo(id: string): Modelo | undefined {
  return MODELOS.find((m) => m.id === id);
}

/** Quantas etapas e quantos itens um modelo traz prontos (para mostrar no card). */
export function contarModelo(m: Modelo): { etapas: number; itens: number } {
  return { etapas: m.etapas.length, itens: m.etapas.reduce((s, e) => s + e.itens.length, 0) };
}

/**
 * Gera os itens prontos de um modelo, no formato que a obra grava.
 * Valores zerados de propósito: o arquiteto preenche quantidades e preços depois.
 */
export function itensDoModelo(id: string): Item[] {
  const m = getModelo(id);
  if (!m) return [];
  const itens: Item[] = [];
  let ordem = 0;
  m.etapas.forEach((etapa, i) => {
    for (const it of etapa.itens) {
      ordem += 1;
      itens.push({
        id: crypto.randomUUID(),
        etapaNum: i + 1,
        etapa: etapa.nome,
        ambiente: etapa.ambiente ?? m.ambientePadrao ?? "",
        descricao: it.descricao,
        ...(it.unidade ? { unidade: it.unidade } : {}),
        quantidade: it.quantidade ?? 1,
        valorUnitario: 0,
        valorOrcado: 0,
        valorReal: 0,
        feito: false,
        pago: false,
        ordem,
      });
    }
  });
  return itens;
}
