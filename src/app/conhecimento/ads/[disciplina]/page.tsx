// src/app/conhecimento/ads/[disciplina]/page.tsx

import Link from "next/link";
import type { Metadata } from "next";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { CardLink } from "@/components/formacao/CardLink";
import { disciplinas, getSemestre } from "@/data/formacao";
import { getDisciplinaEstudos, getEstudoEntries, groupByTema } from "@/lib/formacao";

export const dynamicParams = false;

/** Só gera página para disciplinas com algum artigo de estudo publicado. */
export function generateStaticParams() {
  const slugs = new Set(getEstudoEntries().map((e) => e.disciplina.slug));
  return [...slugs].map((disciplina) => ({ disciplina }));
}

function getDisciplina(slug: string) {
  return disciplinas.find((d) => d.slug === slug)!;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ disciplina: string }>;
}): Promise<Metadata> {
  const disciplina = getDisciplina((await params).disciplina);
  return {
    title: disciplina.titulo,
    description: `Artigos sobre ${disciplina.titulo}, disciplina do curso de ADS.`,
  };
}

export default async function DisciplinaPage({
  params,
}: {
  params: Promise<{ disciplina: string }>;
}) {
  const disciplina = getDisciplina((await params).disciplina);
  const temas = groupByTema(getDisciplinaEstudos(disciplina.slug));

  return (
    <SectionWrapper>
      <div className="max-w-3xl mx-auto min-w-0 w-full space-y-8">
        <header>
          <nav className="font-mono text-xs text-muted-foreground mb-3">
            <Link href="/conhecimento" className="hover:text-primary">
              Conhecimento
            </Link>
            {" / "}
            <Link href="/conhecimento/ads" className="hover:text-primary">
              ADS
            </Link>
          </nav>
          <div className="font-mono text-xs uppercase tracking-wide text-primary mb-2">
            {disciplina.semestre}º semestre ·{" "}
            {getSemestre(disciplina.semestre).periodo.slice(-4)}
          </div>
          <h1 className="font-sans text-3xl md:text-4xl font-bold">
            {disciplina.titulo}
          </h1>
        </header>

        {temas.map((tema) => (
          <section key={tema.numero} className="space-y-4">
            <h2 className="font-sans text-xl font-semibold">
              <span className="font-mono text-sm text-muted-foreground mr-2">
                Tema {tema.numero} de {disciplina.temas.length}
              </span>
              {tema.titulo}
            </h2>
            <ol className="space-y-4">
              {tema.entries.map((entry) => (
                <li key={entry.href}>
                  <CardLink
                    href={entry.href}
                    label={`Artigo ${entry.ordem ?? ""}`}
                    title={entry.title}
                    description={entry.summary}
                  />
                </li>
              ))}
            </ol>
          </section>
        ))}

        <Link href="/conhecimento/ads" className="inline-block text-primary hover:underline">
          ← Voltar para ADS
        </Link>
      </div>
    </SectionWrapper>
  );
}
