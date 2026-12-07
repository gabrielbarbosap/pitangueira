"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Modal } from "./Modal";
import { useObras } from "@/lib/obras";
import { ErroDePlano } from "@/lib/planos";
import { MODELOS, contarModelo, getModelo, type IconeModelo } from "@/lib/modelos";

function geraCodigo() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

/** Ícone de cada modelo (traço simples, cor herdada do contexto). */
function IconeModeloSvg({ nome }: { nome: IconeModelo }) {
  const p = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (nome === "apartamento")
    return (
      <svg {...p}>
        <path d="M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16" />
        <path d="M14 21V9h5a1 1 0 0 1 1 1v11" />
        <path d="M7 8h2M7 12h2M7 16h2M17 13h0M17 17h0" />
        <path d="M3 21h18" />
      </svg>
    );
  if (nome === "banheiro")
    return (
      <svg {...p}>
        <path d="M5 4h3v6" />
        <path d="M4 10h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2Z" />
        <path d="M7 17l-1 3M17 17l1 3" />
      </svg>
    );
  if (nome === "cozinha")
    return (
      <svg {...p}>
        <path d="M4 7h16" />
        <path d="M5 7v13h14V7" />
        <path d="M9 3v4M12 3v4M15 3v4" />
        <path d="M9 11v6" />
      </svg>
    );
  // casa
  return (
    <svg {...p}>
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-6h4v6" />
    </svg>
  );
}

function IconeMaisSetup() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function IconeCheck() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function ObraDialog({ aberto, onFechar }: { aberto: boolean; onFechar: () => void }) {
  const { criarObra, obras } = useObras();
  const router = useRouter();
  const [passo, setPasso] = useState<1 | 2>(1);
  // Escolha de partida: id de modelo, "zero" (em branco) ou "copia:<obraId>".
  const [sel, setSel] = useState<string | null>(null);
  const [nome, setNome] = useState("");
  const [codigo, setCodigo] = useState("");
  const [teto, setTeto] = useState("");
  const [verProjetos, setVerProjetos] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (aberto) {
      setPasso(1);
      setSel(null);
      setNome("");
      setCodigo(geraCodigo());
      setTeto("");
      setVerProjetos(false);
      setErro("");
    }
  }, [aberto]);

  // Avança para os detalhes já com um nome sugerido pela escolha.
  function escolher(valor: string, nomeSugerido: string) {
    setSel(valor);
    setNome(nomeSugerido);
    setErro("");
    setPasso(2);
  }

  // Resumo da escolha, mostrado no topo do passo 2.
  const detalhe = useMemo(() => {
    if (!sel) return null;
    if (sel === "zero") return { icone: <IconeMaisSetup />, titulo: "Do zero", sub: "Projeto em branco" };
    if (sel.startsWith("copia:")) {
      const o = obras.find((x) => x.id === sel.slice(6));
      const n = o?.resumo?.itens ?? 0;
      return { icone: <IconeModeloSvg nome="apartamento" />, titulo: `Cópia de ${o?.nome ?? "projeto"}`, sub: `${n} ${n === 1 ? "item" : "itens"}` };
    }
    const m = getModelo(sel);
    if (!m) return null;
    const c = contarModelo(m);
    return { icone: <IconeModeloSvg nome={m.icone} />, titulo: m.nome, sub: `${c.etapas} etapas · ${c.itens} itens prontos` };
  }, [sel, obras]);

  const valido = nome.trim() && codigo.trim();

  async function salvar() {
    if (!valido || salvando) return;
    setSalvando(true);
    setErro("");
    const origemId = sel?.startsWith("copia:") ? sel.slice(6) : undefined;
    const modeloId = sel && sel !== "zero" && !sel.startsWith("copia:") ? sel : undefined;
    try {
      const id = await criarObra(
        { nome: nome.trim(), accessCode: codigo.trim().toUpperCase(), orcamentoTotal: Number(teto) || 0 },
        origemId,
        modeloId,
      );
      onFechar();
      router.push(`/obra/${id}`);
    } catch (e) {
      setErro(e instanceof ErroDePlano ? `${e.bloqueio.texto} ${e.bloqueio.dica}` : "Não consegui criar o projeto. Tente de novo.");
    } finally {
      setSalvando(false);
    }
  }

  return (
    <Modal aberto={aberto} onFechar={onFechar} titulo="Novo projeto">
      <p className="rotulo-tec -mt-2 mb-3 text-ink/45">Passo {passo} de 2</p>

      {passo === 1 ? (
        <div key="p1" className="surge space-y-4">
          <p className="text-sm leading-relaxed text-ink/65">
            Escolha um modelo e o projeto já nasce com as etapas e os itens na ordem certa — você só ajusta quantidades e preços. Ganha tempo e não esquece nenhuma etapa.
          </p>

          <div className="grid grid-cols-2 gap-2.5" role="list">
            {MODELOS.map((m, i) => {
              const c = contarModelo(m);
              return (
                <button
                  key={m.id}
                  type="button"
                  role="listitem"
                  onClick={() => escolher(m.id, m.nome)}
                  style={{ animationDelay: `${i * 55}ms` }}
                  className="prancha prancha-clicavel surge flex flex-col gap-2 p-3.5 text-left"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-pitanga/10 text-pitanga">
                    <IconeModeloSvg nome={m.icone} />
                  </span>
                  <span className="block text-sm font-semibold leading-tight text-ink">{m.nome}</span>
                  <span className="rotulo-tec text-pitanga">{c.etapas} etapas · {c.itens} itens</span>
                  <span className="block text-xs leading-snug text-ink/55">{m.tagline}</span>
                </button>
              );
            })}

            <button
              type="button"
              role="listitem"
              onClick={() => escolher("zero", "")}
              style={{ animationDelay: `${MODELOS.length * 55}ms` }}
              className="prancha-clicavel surge col-span-2 flex items-center gap-3 rounded-[var(--radius-cartao)] border border-dashed border-ink/30 bg-transparent p-3.5 text-left"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-ink/[0.06] text-ink/70">
                <IconeMaisSetup />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-ink">Começar do zero</span>
                <span className="block text-xs text-ink/55">Projeto em branco. Você monta o orçamento e o escopo.</span>
              </span>
            </button>
          </div>

          {obras.length > 0 && (
            <div className="border-t border-linha pt-3">
              <button
                type="button"
                onClick={() => setVerProjetos((v) => !v)}
                aria-expanded={verProjetos}
                className="clicavel flex w-full items-center gap-2 rounded-xl py-1 text-left"
              >
                <span className="text-sm font-medium text-ink/75">Partir de um projeto meu</span>
                <span className="h-px flex-1 bg-linha" />
                <span className="rotulo-tec text-ink/50">{verProjetos ? "Ocultar" : `${obras.length}`}</span>
              </button>
              {verProjetos && (
                <div className="surge mt-2 space-y-2">
                  <p className="text-xs text-ink/50">Leva os itens e o escopo, sem pagamentos, aprovação, cliente nem endereço.</p>
                  <ul className="max-h-48 space-y-2 overflow-y-auto pr-0.5">
                    {obras.map((o) => {
                      const n = o.resumo?.itens ?? 0;
                      return (
                        <li key={o.id}>
                          <button
                            type="button"
                            onClick={() => escolher(`copia:${o.id}`, "")}
                            className="clicavel flex w-full items-center gap-2.5 rounded-2xl border border-linha bg-white px-3.5 py-2.5 text-left transition-colors hover:border-ink/40"
                          >
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-sm font-semibold text-ink">{o.nome}</span>
                              <span className="block text-xs text-ink/55">
                                {n} {n === 1 ? "item" : "itens"}
                                {o.arquivada ? " · arquivado" : ""}
                              </span>
                            </span>
                            <span aria-hidden className="text-ink/35">→</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div key="p2" className="surge space-y-4">
          {detalhe && (
            <div className="flex items-center gap-3 rounded-2xl border border-linha bg-ink/[0.03] p-3">
              <span className="pop flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-pitanga/10 text-pitanga">
                {detalhe.icone}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink">{detalhe.titulo}</p>
                <p className="truncate text-xs text-ink/55">{detalhe.sub}</p>
              </div>
              <span className="pop flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-pitanga text-white">
                <IconeCheck />
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={() => setPasso(1)}
            className="clicavel -mt-1 inline-flex items-center gap-1 text-sm font-medium text-pitanga hover:underline"
          >
            ← Trocar ponto de partida
          </button>

          <div>
            <label className="rotulo-campo">Nome do projeto</label>
            <input
              className="input-pit"
              aria-label="Nome do projeto"
              placeholder="Ex.: Casa Pitanga"
              autoFocus
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && salvar()}
            />
          </div>

          <div>
            <label className="rotulo-campo">Chave de acesso (para os clientes)</label>
            <div className="flex gap-2">
              <input className="input-pit font-mono tracking-widest" aria-label="Chave de acesso" value={codigo} onChange={(e) => setCodigo(e.target.value.toUpperCase())} />
              <button type="button" onClick={() => setCodigo(geraCodigo())} className="btn btn-linha shrink-0 px-3 font-mono text-[11px] font-semibold uppercase tracking-wider" title="Gerar uma chave nova">
                Gerar
              </button>
            </div>
            <p className="mt-1 text-xs text-ink/50">O cliente usa essa chave, junto com o link do projeto, para acompanhar tudo.</p>
          </div>

          <div>
            <label className="rotulo-campo">Orçamento disponível (R$) — opcional</label>
            <input type="number" inputMode="decimal" aria-label="Orçamento disponível" className="input-pit" placeholder="0,00" value={teto} onChange={(e) => setTeto(e.target.value)} />
            <p className="mt-1 text-xs text-ink/50">O teto do projeto. Pode ser definido depois, em Ajustes.</p>
          </div>

          {erro && (
            <p role="alert" className="rounded-xl bg-pitanga/10 px-3 py-2 text-[13px] text-pitanga">
              {erro}
            </p>
          )}

          <button onClick={salvar} disabled={!valido || salvando} className="btn btn-primario w-full px-4 py-3 text-sm">
            {salvando ? "Criando…" : "Criar projeto"}
          </button>
        </div>
      )}
    </Modal>
  );
}
