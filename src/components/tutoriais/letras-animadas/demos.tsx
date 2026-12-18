// src/components/tutoriais/letras-animadas/demos.tsx
//
// Versões parciais do PetersonRideSeason, uma por passo do tutorial
// (src/content/conhecimento/animando-letras-react.mdx). Cada demo mostra só
// o que o leitor já construiu até aquele ponto do texto.

"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  COLORS,
  INITIAL,
  NEW_RIDE,
  PETE,
  SON,
  type Letter,
} from "./PetersonRideSeason";

const TRANSITION =
  "transition-[left,opacity,color] duration-700 ease-[cubic-bezier(.4,0,.2,1)] motion-reduce:transition-none";

function Stage({
  letters,
  label,
  animate = true,
}: {
  letters: Letter[];
  label: string;
  animate?: boolean;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      style={{
        position: "relative",
        width: "13ch",
        height: "1.3em",
        margin: "1.5rem auto 1rem",
        fontFamily: "var(--font-mono), ui-monospace, monospace",
        fontSize: 40,
        fontWeight: 500,
        lineHeight: 1.3,
      }}
    >
      {letters.map((l) => (
        <span
          key={l.id}
          className={animate ? TRANSITION : undefined}
          style={{
            position: "absolute",
            top: 0,
            left: `${l.pos}ch`,
            opacity: l.visible ? 1 : 0,
            color: COLORS[l.color],
          }}
        >
          {l.final}
        </span>
      ))}
    </div>
  );
}

function Botao({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded border border-border px-3 py-1.5 font-mono text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
    >
      {children}
    </button>
  );
}

function Moldura({ legenda, children }: { legenda: string; children: ReactNode }) {
  return (
    <figure className="my-6 rounded-lg border border-border bg-card px-4 py-2">
      {children}
      <figcaption className="mt-3 text-center font-mono text-xs text-muted-foreground">
        {legenda}
      </figcaption>
    </figure>
  );
}

/** Passo 2: as letras paradas no palco, cada uma em sua coluna. */
export function DemoPalco() {
  return (
    <Moldura legenda="passo 2 · letras posicionadas em ch">
      <Stage letters={INITIAL} label="Peterson" animate={false} />
    </Moldura>
  );
}

/** Passo 3: mudar `pos` e deixar o CSS animar o caminho. */
export function DemoMovimento() {
  const [invertido, setInvertido] = useState(false);
  const letters = invertido
    ? INITIAL.map((l) => ({ ...l, pos: 11 - l.pos }))
    : INITIAL;

  return (
    <Moldura legenda="passo 3 · só a posição muda; a transição faz o resto">
      <Stage letters={letters} label={invertido ? "nosreteP" : "Peterson"} />
      <div className="mb-2 flex justify-center">
        <Botao onClick={() => setInvertido((v) => !v)}>
          {invertido ? "Desinverter" : "Inverter"}
        </Botao>
      </div>
    </Moldura>
  );
}

/** Passo 4: cor e opacidade também são estado, e também animam. */
export function DemoCorOpacidade() {
  const [etapa, setEtapa] = useState(0);
  const letters = INITIAL.map((l) =>
    PETE.includes(l.id)
      ? { ...l, color: etapa >= 1 ? ("danger" as const) : l.color, visible: etapa < 2 }
      : l
  );
  const rotulos = ["Marcar PETE", "Apagar PETE", "Restaurar"];

  return (
    <Moldura legenda="passo 4 · primeiro a cor, depois a opacidade">
      <Stage letters={letters} label={etapa < 2 ? "Peterson" : "rson"} />
      <div className="mb-2 flex justify-center">
        <Botao onClick={() => setEtapa((e) => (e + 1) % 3)}>{rotulos[etapa]}</Botao>
      </div>
    </Moldura>
  );
}

/**
 * Passos 5 e 6: a linha do tempo, sem embaralhamento.
 * `entrarESair` liga as letras novas de "ride sea" e a saída delas.
 */
function Roteiro({ entrarESair }: { entrarESair: boolean }) {
  const [letters, setLetters] = useState<Letter[]>(INITIAL);

  useEffect(() => {
    const cleanups: (() => void)[] = [];

    const later = (ms: number, fn: () => void) => {
      const t = window.setTimeout(fn, ms);
      cleanups.push(() => window.clearTimeout(t));
    };
    const patch = (id: string, p: Partial<Letter>) =>
      setLetters((ls) => ls.map((l) => (l.id === id ? { ...l, ...p } : l)));
    const add = (l: Omit<Letter, "visible">) => {
      setLetters((ls) => [...ls, { ...l, visible: false }]);
      later(50, () => patch(l.id, { visible: true }));
    };
    const remove = (id: string) => {
      patch(id, { visible: false });
      later(750, () => setLetters((ls) => ls.filter((l) => l.id !== id)));
    };

    later(1800, () => {
      PETE.forEach((id) => patch(id, { color: "danger" }));
      patch("R", { pos: 1 });
      patch("S", { pos: 9 });
      patch("O", { pos: 10 });
      patch("N", { pos: 11 });
      if (entrarESair) {
        add({ id: "i", final: "i", pos: 2, color: "accent" });
        add({ id: "d", final: "d", pos: 3, color: "accent" });
        add({ id: "e1", final: "e", pos: 4, color: "accent" });
        add({ id: "s1", final: "s", pos: 6, color: "accent" });
        add({ id: "e2", final: "e", pos: 7, color: "accent" });
        add({ id: "a", final: "a", pos: 8, color: "accent" });
      }
      later(300, () => PETE.forEach((id) => patch(id, { visible: false })));
    });

    later(5000, () => {
      if (entrarESair) NEW_RIDE.forEach(remove);
      PETE.forEach((id) => patch(id, { color: "primary", visible: true }));
      SON.forEach((id) => patch(id, { color: "danger" }));
      later(400, () => SON.forEach((id) => patch(id, { visible: false })));
      patch("P", { pos: 4 });
      patch("E1", { pos: 5 });
      patch("T", { pos: 6 });
      patch("E2", { pos: 7 });
      patch("R", { pos: 8 });
    });

    return () => cleanups.forEach((fn) => fn());
  }, [entrarESair]);

  return (
    <Stage
      letters={letters}
      label={
        entrarESair
          ? "Peterson se transforma em ride season e depois em Peter"
          : "Peterson perde letras e depois vira Peter"
      }
    />
  );
}

function DemoRoteiro({ entrarESair, legenda }: { entrarESair: boolean; legenda: string }) {
  const [runKey, setRunKey] = useState(0);
  return (
    <Moldura legenda={legenda}>
      <Roteiro key={runKey} entrarESair={entrarESair} />
      <div className="mb-2 flex justify-center">
        <Botao onClick={() => setRunKey((k) => k + 1)}>Reiniciar</Botao>
      </div>
    </Moldura>
  );
}

/** Passo 5: só as letras que já existem; sobram espaços vazios em "r    son". */
export function DemoLinhaDoTempo() {
  return (
    <DemoRoteiro
      entrarESair={false}
      legenda="passo 5 · setTimeout como roteiro (ainda com espaços vazios)"
    />
  );
}

/** Passo 6: letras novas entram com fade e saem antes de ser removidas. */
export function DemoEntraESai() {
  return (
    <DemoRoteiro
      entrarESair
      legenda="passo 6 · letras que entram e saem, sem embaralhar"
    />
  );
}
