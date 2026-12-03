import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getPost, posts } from "../posts";
import { CTA, formatarData } from "../ui";
import { artigoJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return {
    title: `${p.titulo} — Pitangueira`,
    description: p.resumo,
    keywords: [p.palavraChave, "gestão de obras", "arquitetos", "engenheiros", "mestre de obra"],
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      url: `/blog/${slug}`,
      title: p.titulo,
      description: p.resumo,
      publishedTime: p.data,
      modifiedTime: p.atualizadoEm ?? p.data,
      images: ["/blog-og.png"],
    },
    twitter: { card: "summary_large_image", title: p.titulo, description: p.resumo, images: ["/blog-og.png"] },
  };
}

export default function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p className="font-mono text-xs uppercase tracking-wider text-ink/40">Carregando…</p>}>
      <Conteudo params={params} />
    </Suspense>
  );
}

async function Conteudo({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const outros = posts.filter((x) => x.slug !== slug).slice(0, 2);
  return (
    <article className="mx-auto max-w-[720px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: artigoJsonLd(p) }} />
      <Link href="/blog" className="text-sm font-medium text-pitanga hover:underline">
        ← Blog
      </Link>
      <p className="rotulo-tec mt-4 text-pitanga">{p.categoria}</p>
      <h1 className="mt-2 text-balance text-3xl font-semibold tracking-tight text-ink sm:text-[40px] sm:leading-[1.1]">{p.titulo}</h1>
      <p className="mt-4 text-[19px] leading-relaxed text-ink/70">{p.resumo}</p>
      <div className="mt-5 flex items-center gap-3 border-b border-linha pb-6 text-sm text-ink/50">
        <time dateTime={p.data}>{formatarData(p.data)}</time>
        <span aria-hidden>·</span>
        <span>{p.leituraMin} min de leitura</span>
      </div>

      {p.corpo}

      <CTA />

      {outros.length > 0 && (
        <section className="mt-14 border-t border-linha pt-8">
          <p className="rotulo-tec text-ink/45">Continue lendo</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {outros.map((o) => (
              <Link key={o.slug} href={`/blog/${o.slug}`} className="prancha block p-5 transition-colors hover:border-ink/40">
                <span className="rotulo-tec text-pitanga">{o.categoria}</span>
                <span className="mt-1 block font-semibold leading-snug text-ink">{o.titulo}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
