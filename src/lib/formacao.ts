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

const ROOT = path.join(process.cwd(), "src", "content", "formacao");

/**
 * Lê src/content/formacao/<disciplina>/<artigo>.mdx (exceto rascunhos).
 * Pasta ou tema que não existir em src/data/formacao.ts quebra o build,
 * para um erro de digitação não sumir com um artigo em silêncio.
 */
export function getFormacaoEntries(): FormacaoEntry[] {
  const entries: FormacaoEntry[] = [];

  for (const pasta of fs.readdirSync(ROOT)) {
    if (!fs.statSync(path.join(ROOT, pasta)).isDirectory()) continue;

    const disciplina = disciplinas.find((d) => d.slug === pasta);
    if (!disciplina) {
      throw new Error(
        `Pasta src/content/formacao/${pasta} não corresponde a nenhuma disciplina em src/data/formacao.ts`,
      );
    }

    for (const file of fs.readdirSync(path.join(ROOT, pasta))) {
      if (!file.endsWith(".mdx")) continue;
      const slug = file.replace(/\.mdx$/, "");
      const raw = fs.readFileSync(path.join(ROOT, pasta, file), "utf8");
      const meta = { slug, ...matter(raw).data } as ContentEntryMeta;
      if (meta.status === "rascunho") continue;

      const { periodo } = getSemestre(disciplina.semestre);
      const entry: FormacaoEntry = {
        ...meta,
        disciplina,
        href: `/formacao/${disciplina.slug}/${slug}`,
        periodo:
          meta.tipo === "tcc" ? `TCC feito no ${periodo}` : `Estudado no ${periodo}`,
      };

      if (meta.tipo !== "tcc") {
        const index = disciplina.temas.findIndex((t) => slugify(t) === meta.tema);
        if (index === -1) {
          throw new Error(
            `${pasta}/${file}: tema "${meta.tema}" não existe em ${disciplina.titulo}. ` +
              `Use um destes: ${disciplina.temas.map(slugify).join(", ")}`,
          );
        }
        entry.temaTitulo = disciplina.temas[index];
        entry.temaNumero = index + 1;
      }

      entries.push(entry);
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

export function getDisciplinaEntries(slug: string): FormacaoEntry[] {
  return getFormacaoEntries().filter((e) => e.disciplina.slug === slug);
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
