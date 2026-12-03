import type { Post } from "./tipos";
import { gestaoCelular } from "./conteudo/gestao-de-obras-pelo-celular";
import { planilhaLimites } from "./conteudo/planilha-de-obra-limites";
import { cobrarCliente } from "./conteudo/como-cobrar-cliente-na-obra";
import { acompanharObra } from "./conteudo/acompanhar-obra-a-distancia";
import { orcamentoDeObra } from "./conteudo/como-fazer-orcamento-de-obra";

/**
 * Todos os posts do blog, do mais novo para o mais antigo (é a ordem que o índice mostra).
 * Post novo = arquivo novo em `app/blog/conteudo/` importado e colocado aqui. Veja o README / AGENTS.
 */
export const posts: Post[] = [gestaoCelular, planilhaLimites, cobrarCliente, acompanharObra, orcamentoDeObra];

/** Acha um post pelo slug (ou nulo). */
export const getPost = (slug: string): Post | null => posts.find((p) => p.slug === slug) ?? null;
