// src/app/conhecimento/ads/page.tsx

import Link from "next/link";
import type { Metadata } from "next";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { ShufflingTitle } from "@/components/ShufflingTitle";
import { CardLink } from "@/components/formacao/CardLink";
import { semestres } from "@/data/formacao";
import { getEstudoEntries, groupByTema } from "@/lib/formacao";

export const metadata: Metadata = {
  title: "ADS",
  description:
    "Artigos sobre os temas estudados no curso de Análise e Desenvolvimento de Sistemas.",
};

export default function AdsPage() {
  const entries = getEstudoEntries();

  // Só entram disciplinas com artigo publicado.
  const estudos = semestres
    .map((semestre) => {
      const disciplinas = [
        ...new Map(
          entries
            .filter((e) => e.disciplina.semestre === semestre.numero)
            .map((e) => [e.disciplina.slug, e.disciplina]),
        ).values(),
      ].map((disciplina) => {
        const doDisciplina = entries.filter((e) => e.disciplina === disciplina);
        return {
          disciplina,
          artigos: doDisciplina.length,
          temas: groupByTema(doDisciplina).length,
        };
      });
      return { semestre, disciplinas };
    })
    .filter((s) => s.disciplinas.length > 0);

  return (
    <SectionWrapper>
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="space-y-4">
          <nav className="font-mono text-xs text-muted-foreground">
            <Link href="/conhecimento" className="hover:text-primary">
              Conhecimento
            </Link>
          </nav>
          <ShufflingTitle
            text="ADS"
            className="text-3xl font-bold tracking-tight text-primary"
          />
          <p className="text-lg leading-relaxed">
            Um artigo por tema estudado no curso de{" "}
            <strong>Análise e Desenvolvimento de Sistemas</strong>, organizados
            na ordem em que estudei cada disciplina. Os TCCs e a trajetória do
            curso estão em{" "}
            <Link href="/formacao" className="text-primary hover:underline">
              Formação
            </Link>
            .
          </p>
        </div>

        {estudos.map(({ semestre, disciplinas }) => (
          <section key={semestre.numero} className="space-y-4">
            <h2 className="font-mono text-sm uppercase tracking-wide text-muted-foreground">
              {semestre.numero}º semestre · {semestre.periodo.slice(-4)}
            </h2>
            <ul className="grid sm:grid-cols-2 gap-4">
              {disciplinas.map(({ disciplina, artigos, temas }) => (
                <li key={disciplina.slug}>
                  <CardLink
                    href={`/conhecimento/ads/${disciplina.slug}`}
                    label="Disciplina"
                    title={disciplina.titulo}
                    description={`${artigos} ${artigos === 1 ? "artigo" : "artigos"} · ${temas} de ${disciplina.temas.length} temas`}
                  />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </SectionWrapper>
  );
}
