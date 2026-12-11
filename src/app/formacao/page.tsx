// src/app/formacao/page.tsx

import type { Metadata } from "next";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { ShufflingTitle } from "@/components/ShufflingTitle";
import { CardLink } from "@/components/formacao/CardLink";
import { semestres } from "@/data/formacao";
import { getFormacaoEntries, groupByTema } from "@/lib/formacao";

export const metadata: Metadata = {
  title: "Formação",
  description: "Trajetória de Peterson em Análise e Desenvolvimento de Sistemas.",
};

export default function FormacaoPage() {
  const entries = getFormacaoEntries();
  const tccs = entries.filter((e) => e.tipo === "tcc");

  // Só entram disciplinas com artigo de estudo publicado.
  const estudos = semestres
    .map((semestre) => {
      const disciplinas = [
        ...new Map(
          entries
            .filter((e) => e.tipo !== "tcc" && e.disciplina.semestre === semestre.numero)
            .map((e) => [e.disciplina.slug, e.disciplina]),
        ).values(),
      ].map((disciplina) => {
        const doDisciplina = entries.filter((e) => e.disciplina === disciplina);
        return {
          disciplina,
          artigos: doDisciplina.filter((e) => e.tipo !== "tcc").length,
          temas: groupByTema(doDisciplina).length,
        };
      });
      return { semestre, disciplinas };
    })
    .filter((s) => s.disciplinas.length > 0);

  return (
    <SectionWrapper>
      <div className="max-w-3xl mx-auto space-y-8">
        <ShufflingTitle
          text="Formação ADS"
          className="text-3xl font-bold tracking-tight text-primary"
        />

        <p className="text-lg leading-relaxed">
          Formado em <strong>Análise e Desenvolvimento de Sistemas</strong>{" "}
          . Durante o curso, documentei parte
          dos estudos —
          material que aos poucos vem virando o conteúdo deste site.
        </p>

        <p className="text-lg leading-relaxed">
          No último semestre, desenvolvi TCCs em diferentes áreas do
          curso:
        </p>

        <ul className="grid sm:grid-cols-2 gap-4">
          {tccs.map((tcc) => (
            <li key={tcc.href}>
              <CardLink
                href={tcc.href}
                label="TCC"
                title={tcc.disciplina.titulo}
                description="TCC do curso de ADS."
              />
            </li>
          ))}
        </ul>

        {estudos.length > 0 && (
          <>
            <p className="text-lg leading-relaxed">
              Também estou transformando em artigos o que estudei nas
              disciplinas do curso:
            </p>

            {estudos.map(({ semestre, disciplinas }) => (
              <section key={semestre.numero} className="space-y-4">
                <h2 className="font-mono text-sm uppercase tracking-wide text-muted-foreground">
                  {semestre.numero}º semestre · {semestre.periodo.slice(-4)}
                </h2>
                <ul className="grid sm:grid-cols-2 gap-4">
                  {disciplinas.map(({ disciplina, artigos, temas }) => (
                    <li key={disciplina.slug}>
                      <CardLink
                        href={`/formacao/${disciplina.slug}`}
                        label="Disciplina"
                        title={disciplina.titulo}
                        description={`${artigos} ${artigos === 1 ? "artigo" : "artigos"} · ${temas} de ${disciplina.temas.length} temas`}
                      />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </>
        )}
      </div>
    </SectionWrapper>
  );
}
