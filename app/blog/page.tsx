import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "./posts";
import { formatarData } from "./ui";
import { SITE_URL } from "@/lib/seo";

const DESCRICAO =
  "Guias práticos de gestão de obras para arquitetos, engenheiros e mestres de obra: orçamento, acompanhamento, cobrança e produtividade no canteiro.";

export const metadata: Metadata = {
  title: "Blog — Pitangueira",
  description: DESCRICAO,
  alternates: { canonical: "/blog" },
  openGraph: { type: "website", url: "/blog", title: "Blog da Pitangueira", description: DESCRICAO },
};

const blogJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${SITE_URL}/blog#blog`,
  name: "Blog da Pitangueira",
  url: `${SITE_URL}/blog`,
  inLanguage: "pt-BR",
  description: DESCRICAO,
  publisher: { "@id": `${SITE_URL}/#organizacao` },
  blogPost: posts.map((p) => ({
    "@type": "BlogPosting",
    headline: p.titulo,
    description: p.resumo,
    url: `${SITE_URL}/blog/${p.slug}`,
    datePublished: p.data,
    dateModified: p.atualizadoEm ?? p.data,
  })),
};

export default function BlogIndex() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <header className="max-w-2xl">
        <p className="rotulo-tec text-pitanga">Blog</p>
        <h1 className="mt-2 text-balance text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Gestão de obras, na prática</h1>
        <p className="mt-4 text-[17px] leading-relaxed text-ink/70">
          Guias diretos para quem projeta e constrói: orçar, acompanhar, cobrar e perder menos tempo — com o cliente acompanhando a obra de perto.
        </p>
      </header>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {posts.map((p) => (
          <article key={p.slug} className="prancha flex flex-col p-6">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-pitanga/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-pitanga-escuro">{p.categoria}</span>
              <span className="text-xs text-ink/45">{p.leituraMin} min de leitura</span>
            </div>
            <h2 className="mt-3 text-xl font-semibold leading-snug tracking-tight text-ink">
              <Link href={`/blog/${p.slug}`} className="hover:text-pitanga">
                {p.titulo}
              </Link>
            </h2>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink/70">{p.resumo}</p>
            <div className="mt-4 flex items-center justify-between border-t border-linha pt-4">
              <time dateTime={p.data} className="text-xs text-ink/50">{formatarData(p.data)}</time>
              <Link href={`/blog/${p.slug}`} className="text-sm font-semibold text-pitanga hover:underline">
                Ler →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
