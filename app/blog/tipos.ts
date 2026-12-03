import type { ReactNode } from "react";

/**
 * Um post do blog. Conteúdo focado em SEO: cada post tem título, resumo (vira a meta description e a chamada no
 * índice), data, categoria, a palavra-chave principal e o corpo em JSX (usa os componentes de `app/blog/ui.tsx`).
 * Funcionalidade/post novo = arquivo novo em `app/blog/conteudo/` registrado em `app/blog/posts.ts`.
 */
export interface Post {
  /** Vira a URL /blog/<slug>. Use kebab-case com a palavra-chave. */
  slug: string;
  /** Título do post (H1 e <title>). */
  titulo: string;
  /** Resumo de 1–2 frases: meta description, Open Graph e chamada no índice. ~150–160 caracteres. */
  resumo: string;
  /** Data de publicação (ISO, ex.: "2026-12-03"). */
  data: string;
  /** Data da última atualização (ISO). Vazio = igual à publicação. */
  atualizadoEm?: string;
  /** Categoria curta (ex.: "Orçamento", "Gestão", "Cobrança"). */
  categoria: string;
  /** Palavra-chave principal (para keywords e referência). */
  palavraChave: string;
  /** Tempo de leitura em minutos (aproximado). */
  leituraMin: number;
  /** Corpo do post em JSX. */
  corpo: ReactNode;
}
