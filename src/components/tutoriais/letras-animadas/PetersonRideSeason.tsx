// src/components/tutoriais/letras-animadas/PetersonRideSeason.tsx
//
// Componente final do tutorial "Animando letras com React"
// (src/content/conhecimento/animando-letras-react.mdx). O artigo cita este
// arquivo trecho por trecho: mudou aqui, confira o texto de lá.

"use client";

import { useEffect, useState } from "react";

export type Color = "primary" | "danger" | "accent";

export type Letter = {
  id: string;
  final: string;
  pos: number; // posição em "ch" dentro do palco
  color: Color;
  visible: boolean;
};

const CHARS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

export const COLORS: Record<Color, string> = {
  primary: "var(--foreground)",
  danger: "#e06c5f",
  accent: "var(--primary)",
};

export const INITIAL: Letter[] = [
  { id: "P", final: "P", pos: 2, color: "primary", visible: true },
  { id: "E1", final: "e", pos: 3, color: "primary", visible: true },
  { id: "T", final: "t", pos: 4, color: "primary", visible: true },
  { id: "E2", final: "e", pos: 5, color: "primary", visible: true },
  { id: "R", final: "r", pos: 6, color: "primary", visible: true },
  { id: "S", final: "s", pos: 7, color: "primary", visible: true },
  { id: "O", final: "o", pos: 8, color: "primary", visible: true },
  { id: "N", final: "n", pos: 9, color: "primary", visible: true },
];

export const PETE = ["P", "E1", "T", "E2"];
export const SON = ["S", "O", "N"];
export const NEW_RIDE = ["i", "d", "e1", "s1", "e2", "a"];

type Props = {
  fontSize?: number;
};

function Palco({ fontSize }: { fontSize: number }) {
  const [letters, setLetters] = useState<Letter[]>(INITIAL);
  const [scrambled, setScrambled] = useState<Record<string, string>>({});

  useEffect(() => {
    const cleanups: (() => void)[] = [];
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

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

    const scramble = (id: string, ms: number) => {
      if (reduceMotion) return;
      const end = Date.now() + ms;
      const iv = window.setInterval(() => {
        if (Date.now() >= end) {
          window.clearInterval(iv);
          setScrambled((s) => {
            const n = { ...s };
            delete n[id];
            return n;
          });
        } else {
          const c = CHARS[Math.floor(Math.random() * CHARS.length)];
          setScrambled((s) => ({ ...s, [id]: c }));
        }
      }, 70);
      cleanups.push(() => window.clearInterval(iv));
    };

    const move = (id: string, pos: number) => {
      patch(id, { pos });
      scramble(id, 700);
    };

    // Peterson -> ride season
    later(1800, () => {
      PETE.forEach((id) => patch(id, { color: "danger" }));
      move("R", 1);
      move("S", 9);
      move("O", 10);
      move("N", 11);
      add({ id: "i", final: "i", pos: 2, color: "accent" });
      add({ id: "d", final: "d", pos: 3, color: "accent" });
      add({ id: "e1", final: "e", pos: 4, color: "accent" });
      add({ id: "s1", final: "s", pos: 6, color: "accent" });
      add({ id: "e2", final: "e", pos: 7, color: "accent" });
      add({ id: "a", final: "a", pos: 8, color: "accent" });
      later(300, () => PETE.forEach((id) => patch(id, { visible: false })));
    });

    // ride season -> Peter
    later(5000, () => {
      NEW_RIDE.forEach(remove);
      PETE.forEach((id) => patch(id, { color: "primary", visible: true }));
      SON.forEach((id) => patch(id, { color: "danger" }));
      later(400, () => SON.forEach((id) => patch(id, { visible: false })));
      move("P", 4);
      move("E1", 5);
      move("T", 6);
      move("E2", 7);
      move("R", 8);
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <div
      role="img"
      aria-label="Peterson se transforma em ride season e depois em Peter"
      style={{
        position: "relative",
        width: "13ch",
        height: "1.3em",
        margin: "1.5rem auto 1rem",
        fontFamily: "var(--font-mono), ui-monospace, monospace",
        fontSize,
        fontWeight: 500,
        lineHeight: 1.3,
      }}
    >
      {letters.map((l) => (
        <span
          key={l.id}
          className="transition-[left,opacity,color] duration-700 ease-[cubic-bezier(.4,0,.2,1)] motion-reduce:transition-none"
          style={{
            position: "absolute",
            top: 0,
            left: `${l.pos}ch`,
            opacity: l.visible ? 1 : 0,
            color: COLORS[l.color],
          }}
        >
          {scrambled[l.id] ?? l.final}
        </span>
      ))}
    </div>
  );
}

export function PetersonRideSeason({ fontSize = 40 }: Props) {
  const [runKey, setRunKey] = useState(0);

  return (
    <div className="my-6">
      <Palco key={runKey} fontSize={fontSize} />
      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => setRunKey((k) => k + 1)}
          className="rounded border border-border px-3 py-1.5 font-mono text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
        >
          Reiniciar
        </button>
      </div>
    </div>
  );
}
