import Link from "next/link";
import type { ReactNode } from "react";
import { classeBotao } from "../components/ui/Botao";

/** Peças de texto dos posts do blog. Mantêm todos os posts com a mesma cara e boa legibilidade. */

export function P({ children }: { children: ReactNode }) {
  return <p className="mt-5 text-[17px] leading-relaxed text-ink/80">{children}</p>;
}

/** Subtítulo de seção (H2) — importa para o SEO. */
export function H2({ children }: { children: ReactNode }) {
  return <h2 className="mt-12 text-2xl font-semibold tracking-tight text-ink">{children}</h2>;
}

export function H3({ children }: { children: ReactNode }) {
  return <h3 className="mt-8 text-lg font-semibold tracking-tight text-ink">{children}</h3>;
}

export function Lista({ children }: { children: ReactNode }) {
  return <ul className="mt-4 list-disc space-y-2 pl-5 text-[17px] leading-relaxed text-ink/80 marker:text-pitanga">{children}</ul>;
}

export function Ordenada({ children }: { children: ReactNode }) {
  return <ol className="mt-4 list-decimal space-y-2 pl-5 text-[17px] leading-relaxed text-ink/80 marker:font-semibold marker:text-ink/40">{children}</ol>;
}

/** Caixa de destaque (dica, resumo de um ponto). */
export function Destaque({ children }: { children: ReactNode }) {
  return <aside className="mt-6 rounded-2xl border-l-4 border-pitanga bg-pitanga/[0.06] px-5 py-4 text-[16px] leading-relaxed text-ink/85">{children}</aside>;
}

/** Link (interno ou externo). */
export function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-pitanga underline underline-offset-2 hover:text-pitanga-escuro">
      {children}
    </Link>
  );
}

/** Chamada para ação no fim do post (leva ao teste grátis). */
export function CTA() {
  return (
    <div className="mt-12 rounded-3xl border border-linha bg-white p-6 text-center shadow-[0_24px_50px_-34px_rgba(20,17,15,0.4)] sm:p-8">
      <p className="text-xl font-semibold tracking-tight text-ink">Largue a planilha e organize suas obras</p>
      <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-ink/65">
        Orçamento, andamento e cobrança num só lugar — e o seu cliente acompanha a obra por um código. Teste grátis por 5 dias.
      </p>
      <Link href="/planos" className={classeBotao("primario", "grande", "mt-5 inline-flex")}>
        Começar agora
      </Link>
    </div>
  );
}

const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

/** Formata uma data ISO (YYYY-MM-DD) como "17 de novembro de 2026", sem sofrer com fuso horário. */
export function formatarData(iso: string): string {
  const [ano, mes, dia] = iso.split("-").map(Number);
  return `${dia} de ${MESES[(mes ?? 1) - 1]} de ${ano}`;
}
