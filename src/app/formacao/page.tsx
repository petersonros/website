// src/app/formacao/page.tsx

import Link from "next/link";
import type { Metadata } from "next";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { ShufflingTitle } from "@/components/ShufflingTitle";
import { CardLink } from "@/components/formacao/CardLink";
import { disciplinas, semestres } from "@/data/formacao";
import { getEstudoEntries, getTccEntries } from "@/lib/formacao";

export const metadata: Metadata = {
  title: "Formação",
  description:
    "Trajetória de Peterson em Análise e Desenvolvimento de Sistemas e os TCCs do curso.",
};

export default function FormacaoPage() {
  const tccs = getTccEntries();
  const comArtigos = new Set(getEstudoEntries().map((e) => e.disciplina.slug));
  const tccPorDisciplina = new Map(tccs.map((t) => [t.disciplina.slug, t.href]));

  return (
    <SectionWrapper>
      <div className="max-w-3xl mx-auto space-y-8">
        <ShufflingTitle
          text="Formação ADS"
          className="text-3xl font-bold tracking-tight text-primary"
        />

        <p className="text-lg leading-relaxed">
          Formado em <strong>Análise e Desenvolvimento de Sistemas</strong>,
          em cinco semestres, do 1º semestre de 2024 ao 1º semestre de 2026.
        </p>

        <section className="space-y-4">
          <h2 className="font-sans text-xl font-semibold">TCCs</h2>
          <p className="text-muted-foreground">
            No último semestre, desenvolvi TCCs em diferentes áreas do curso:
          </p>
          <ul className="grid sm:grid-cols-2 gap-4">
            {tccs.map((tcc) => (
              <li key={tcc.href}>
                <CardLink
                  href={tcc.href}
                  label="TCC"
                  title={tcc.disciplina.titulo}
                  description={tcc.title}
                />
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="font-sans text-xl font-semibold">Trajetória acadêmica</h2>
            <p className="text-muted-foreground">
              As disciplinas do curso, semestre a semestre. Os temas estudados
              viram artigos em{" "}
              <Link href="/conhecimento/ads" className="text-primary hover:underline">
                Conhecimento › ADS
              </Link>
              .
            </p>
          </div>

          {semestres.map((semestre) => (
            <div key={semestre.numero} className="space-y-2">
              <h3 className="font-mono text-sm uppercase tracking-wide text-muted-foreground">
                {semestre.numero}º semestre · {semestre.periodo.slice(-4)}
              </h3>
              <ul className="rounded-lg border border-border bg-card divide-y divide-border">
                {disciplinas
                  .filter((d) => d.semestre === semestre.numero)
                  .map((d) => {
                    const tcc = tccPorDisciplina.get(d.slug);
                    return (
                      <li
                        key={d.slug}
                        className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm"
                      >
                        <span>{d.titulo}</span>
                        <span className="flex items-center gap-3 shrink-0 font-mono text-xs">
                          {comArtigos.has(d.slug) && (
                            <Link
                              href={`/conhecimento/ads/${d.slug}`}
                              className="text-primary hover:underline"
                            >
                              artigos
                            </Link>
                          )}
                          {tcc && (
                            <Link href={tcc} className="text-primary hover:underline">
                              TCC
                            </Link>
                          )}
                        </span>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </section>
      </div>
    </SectionWrapper>
  );
}
