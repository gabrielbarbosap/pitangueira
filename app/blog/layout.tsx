import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "../components/Logo";
import { classeBotao } from "../components/ui/Botao";

/** Moldura do blog: topo com a marca, conteúdo centralizado e rodapé. Vale para /blog e /blog/[slug]. */
export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grade flex min-h-dvh flex-col text-ink">
      <header className="sticky top-0 z-40 border-b border-linha bg-papel/85 backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-3">
          <Link href="/blog" aria-label="Blog da Pitangueira">
            <Logo />
          </Link>
          <nav aria-label="Navegação" className="flex items-center gap-5 text-sm font-medium text-ink/70">
            <Link href="/" className="hover:text-ink max-sm:hidden">Site</Link>
            <Link href="/docs" className="hover:text-ink max-sm:hidden">Documentação</Link>
            <Link href="/planos" className={classeBotao("primario", "pequeno")}>Testar grátis</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:py-14">{children}</main>

      <footer className="border-t border-linha bg-papel">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm text-ink/60">
          <Logo />
          <nav aria-label="Rodapé" className="flex flex-wrap items-center gap-5">
            <Link href="/blog" className="hover:text-ink">Blog</Link>
            <Link href="/planos" className="hover:text-ink">Planos</Link>
            <Link href="/docs" className="hover:text-ink">Documentação</Link>
            <Link href="/termos" className="hover:text-ink">Termos de uso</Link>
          </nav>
          <p>Pitangueira · gestão de projetos e obras</p>
        </div>
      </footer>
    </div>
  );
}
