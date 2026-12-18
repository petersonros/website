// src/app/conhecimento/page.tsx

import Link from "next/link";
import type { Metadata } from "next";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { ShufflingTitle } from "@/components/ShufflingTitle";
import { CardLink } from "@/components/formacao/CardLink";
import { getAllEntries } from "@/lib/content";
import { assuntos, subsecoes } from "@/data/conhecimento";

export const metadata: Metadata = {
  title: "Conhecimento",
  description:
    "Base de conhecimento técnico de Peterson, organizada por assunto: Git, sistemas, web, React, ADS e Scratch.",
};

export default function ConhecimentoPage() {
  const entries = getAllEntries("conhecimento");
  const grupos = assuntos
    .map((assunto) => ({
      assunto,
      entries: entries.filter((e) => e.assunto === assunto.slug),
    }))
    .filter((g) => g.entries.length > 0);

  return (
    <SectionWrapper>
      <div className="max-w-3xl mx-auto space-y-10">
        <div className="space-y-4">
          <ShufflingTitle
            text="Conhecimento"
            className="text-3xl font-bold tracking-tight text-primary"
          />
          <p className="text-lg text-muted-foreground">
            O que aprendi na prática e nos estudos, organizado por assunto.
          </p>
        </div>

        {grupos.map(({ assunto, entries }) => (
          <section key={assunto.slug} className="space-y-4">
            <div>
              <h2 className="font-mono text-sm uppercase tracking-wide text-muted-foreground">
                {assunto.titulo}
              </h2>
              <p className="text-sm text-muted-foreground">{assunto.descricao}</p>
            </div>
            <div className="space-y-4">
              {entries.map((entry) => (
                <Link
                  key={entry.slug}
                  href={`/conhecimento/${entry.slug}`}
                  className="hover-accent-border block rounded-lg border border-border bg-card p-5 hover:shadow-lg transition-all"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-xl font-semibold">{entry.title}</h3>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-[10px] uppercase tracking-wide border border-border rounded-full px-2 py-0.5 text-muted-foreground">
                        {entry.kind === "relato" ? "Relato" : "Tutorial"}
                      </span>
                      {entry.status === "em-breve" && (
                        <span className="font-mono text-[10px] uppercase tracking-wide border border-border rounded-full px-2 py-0.5 text-muted-foreground">
                          em breve
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm">{entry.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        ))}

        <section className="space-y-4">
          <h2 className="font-mono text-sm uppercase tracking-wide text-muted-foreground">
            Estudos e ensino
          </h2>
          <ul className="grid sm:grid-cols-2 gap-4">
            {subsecoes.map((s) => (
              <li key={s.href}>
                <CardLink
                  href={s.href}
                  label={s.label}
                  title={s.titulo}
                  description={s.descricao}
                />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </SectionWrapper>
  );
}
