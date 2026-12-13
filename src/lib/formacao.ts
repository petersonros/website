// src/lib/formacao.ts

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { ContentEntryMeta } from "@/types";
import {
  disciplinas,
  getSemestre,
  slugify,
  type Disciplina,
} from "@/data/formacao";

export type FormacaoEntry = ContentEntryMeta & {
  disciplina: Disciplina;
  /** Título do tema (vazio no TCC). */
  temaTitulo?: string;
  /** Posição do tema na disciplina, a partir de 1. */
  temaNumero?: number;
  href: string;
  /** Ex.: "Estudado no 1º semestre de 2024". */
  periodo: string;
};

/**
 * TCCs ficam em Formação; artigos de estudo (um por tema) em Conhecimento.
 * Cada pasta tem a mesma estrutura: <pasta>/<disciplina>/<artigo>.mdx.
 */
const ORIGENS = [
  {
    tcc: true,
    dir: path.join(process.cwd(), "src", "content", "formacao"),
    base: "/formacao",
  },
  {
    tcc: false,
    dir: path.join(process.cwd(), "src", "content", "conhecimento", "ads"),
    base: "/conhecimento/ads",
  },
];

/**
 * Lê TCCs e artigos de estudo (exceto rascunhos). Pasta ou tema que não
 * existir em src/data/formacao.ts, ou arquivo na seção errada, quebra o
 * build, para um erro de digitação não sumir com um artigo em silêncio.
 */
export function getFormacaoEntries(): FormacaoEntry[] {
  const entries: FormacaoEntry[] = [];

  for (const { tcc, dir, base } of ORIGENS) {
    for (const pasta of fs.readdirSync(dir)) {
      if (!fs.statSync(path.join(dir, pasta)).isDirectory()) continue;
      const local = path.relative(process.cwd(), path.join(dir, pasta));

      const disciplina = disciplinas.find((d) => d.slug === pasta);
      if (!disciplina) {
        throw new Error(
          `Pasta ${local} não corresponde a nenhuma disciplina em src/data/formacao.ts`,
        );
      }

      for (const file of fs.readdirSync(path.join(dir, pasta))) {
        if (!file.endsWith(".mdx")) continue;
        const slug = file.replace(/\.mdx$/, "");
        const raw = fs.readFileSync(path.join(dir, pasta, file), "utf8");
        const meta = { slug, ...matter(raw).data } as ContentEntryMeta;
        if (meta.status === "rascunho") continue;

        if ((meta.tipo === "tcc") !== tcc) {
          throw new Error(
            `${local}/${file}: ${tcc ? "só TCCs ficam em Formação" : "TCC deve ficar em src/content/formacao"}`,
          );
        }

        const { periodo } = getSemestre(disciplina.semestre);
        const entry: FormacaoEntry = {
          ...meta,
          disciplina,
          href: `${base}/${disciplina.slug}/${slug}`,
          periodo: tcc ? `TCC feito no ${periodo}` : `Estudado no ${periodo}`,
        };

        if (!tcc) {
          const index = disciplina.temas.findIndex((t) => slugify(t) === meta.tema);
          if (index === -1) {
            throw new Error(
              `${local}/${file}: tema "${meta.tema}" não existe em ${disciplina.titulo}. ` +
                `Use um destes: ${disciplina.temas.map(slugify).join(", ")}`,
            );
          }
          entry.temaTitulo = disciplina.temas[index];
          entry.temaNumero = index + 1;
        }

        entries.push(entry);
      }
    }
  }

  // Ordem do curso: disciplina, tema, posição no tema.
  const ordemDisciplina = (e: FormacaoEntry) => disciplinas.indexOf(e.disciplina);
  return entries.sort(
    (a, b) =>
      ordemDisciplina(a) - ordemDisciplina(b) ||
      (a.temaNumero ?? 0) - (b.temaNumero ?? 0) ||
      (a.ordem ?? 0) - (b.ordem ?? 0),
  );
}

export function getTccEntries(): FormacaoEntry[] {
  return getFormacaoEntries().filter((e) => e.tipo === "tcc");
}

/** Artigos de estudo de ADS (seção Conhecimento). */
export function getEstudoEntries(): FormacaoEntry[] {
  return getFormacaoEntries().filter((e) => e.tipo !== "tcc");
}

export function getDisciplinaEstudos(slug: string): FormacaoEntry[] {
  return getEstudoEntries().filter((e) => e.disciplina.slug === slug);
}

/** Artigos de estudo agrupados por tema, na ordem do curso. */
export function groupByTema(entries: FormacaoEntry[]) {
  const grupos: { titulo: string; numero: number; entries: FormacaoEntry[] }[] = [];
  for (const entry of entries) {
    if (entry.tipo === "tcc") continue;
    const ultimo = grupos[grupos.length - 1];
    if (ultimo?.numero === entry.temaNumero) ultimo.entries.push(entry);
    else
      grupos.push({
        titulo: entry.temaTitulo!,
        numero: entry.temaNumero!,
        entries: [entry],
      });
  }
  return grupos;
}

/**
 * Endereços antigos dos artigos de estudo (/formacao/<disciplina>/<artigo>),
 * publicados antes da mudança para /conhecimento/ads (dez/2026).
 */
export const LEGACY_ESTUDOS: Record<string, string[]> = {
  "algoritmos-e-complexidade": [
    "calculando-a-complexidade",
    "eficiencia-de-algoritmos",
    "notacao-o",
  ],
  "arquitetura-de-computadores": [
    "algebra-booleana",
    "and-or-not",
    "arquitetura-cisc",
    "arquitetura-risc",
    "ascii-e-unicode",
    "bases-de-numeracao",
    "bits-e-bytes",
    "como-o-processador-executa",
    "conversao-entre-bases",
    "entrada-e-saida",
    "evolucao-dos-computadores",
    "hardware-e-software",
    "hierarquia-de-memoria",
    "multicore-e-hyper-threading",
    "multiprocessadores",
    "nand-nor-xor",
    "pipeline-e-superescalar",
    "redes-e-internet",
    "sistema-operacional",
    "von-neumann-e-barramentos",
  ],
  "estrutura-de-dados": [
    "memoria-dinamica-em-c",
    "modularizacao-em-c",
    "o-que-e-estrutura-de-dados",
    "ponteiros-em-c",
  ],
  "pensamento-computacional": [
    "codigo-e-algoritmo",
    "primeiras-linhas-de-codigo",
    "rapido-e-tolo",
  ],
  "sistemas-operacionais": [
    "arquiteturas-de-kernel",
    "modo-kernel-e-system-calls",
    "primeiros-passos-no-linux",
    "tipos-de-sistemas-operacionais",
    "windows-e-unix",
  ],
};
