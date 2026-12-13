// src/app/conhecimento/ads/[disciplina]/[artigo]/page.tsx

import Link from "next/link";
import type { Metadata } from "next";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { EntryDates } from "@/components/EntryDates";
import { getEstudoEntries } from "@/lib/formacao";

export const dynamicParams = false;

export function generateStaticParams() {
  return getEstudoEntries().map((e) => ({
    disciplina: e.disciplina.slug,
    artigo: e.slug,
  }));
}

type Params = Promise<{ disciplina: string; artigo: string }>;

async function getEntry(params: Params) {
  const { disciplina, artigo } = await params;
  const entries = getEstudoEntries();
  const index = entries.findIndex(
    (e) => e.disciplina.slug === disciplina && e.slug === artigo,
  );
  const entry = entries[index];
  // Anterior/próximo só dentro do mesmo tema.
  const mesmoTema = (e?: (typeof entries)[number]) =>
    e && e.disciplina === entry.disciplina && e.tema === entry.tema;
  return {
    entry,
    anterior: mesmoTema(entries[index - 1]) ? entries[index - 1] : undefined,
    proximo: mesmoTema(entries[index + 1]) ? entries[index + 1] : undefined,
  };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { entry } = await getEntry(params);
  return { title: entry.title, description: entry.summary };
}

export default async function ArtigoPage({ params }: { params: Params }) {
  const { entry, anterior, proximo } = await getEntry(params);
  const { disciplina } = entry;
  // O bundler só resolve o import com variáveis simples no caminho.
  const { disciplina: pasta, artigo } = await params;
  const { default: Post } = await import(
    `@/content/conhecimento/ads/${pasta}/${artigo}.mdx`
  );

  return (
    <SectionWrapper>
      <article className="max-w-3xl mx-auto min-w-0 w-full">
        <nav className="font-mono text-xs text-muted-foreground mb-3">
          <Link href="/conhecimento" className="hover:text-primary">
            Conhecimento
          </Link>
          {" / "}
          <Link href="/conhecimento/ads" className="hover:text-primary">
            ADS
          </Link>
          {" / "}
          <Link href={`/conhecimento/ads/${disciplina.slug}`} className="hover:text-primary">
            {disciplina.titulo}
          </Link>
          {entry.temaTitulo && <> / {entry.temaTitulo}</>}
        </nav>
        <h1 className="font-sans text-3xl md:text-4xl font-bold mb-4">
          {entry.title}
        </h1>
        <EntryDates entry={entry} periodo={entry.periodo} />
        <Post />

        {(anterior || proximo) && (
          <nav className="mt-10 grid sm:grid-cols-2 gap-4">
            {anterior && (
              <Link
                href={anterior.href}
                className="hover-accent-border block rounded-lg border border-border p-4"
              >
                <div className="font-mono text-xs text-muted-foreground mb-1">← Anterior</div>
                <div className="font-semibold">{anterior.title}</div>
              </Link>
            )}
            {proximo && (
              <Link
                href={proximo.href}
                className="hover-accent-border block rounded-lg border border-border p-4 sm:col-start-2 sm:text-right"
              >
                <div className="font-mono text-xs text-muted-foreground mb-1">Próximo →</div>
                <div className="font-semibold">{proximo.title}</div>
              </Link>
            )}
          </nav>
        )}

        <Link
          href={`/conhecimento/ads/${disciplina.slug}`}
          className="mt-8 inline-block text-primary hover:underline"
        >
          ← Voltar para {disciplina.titulo}
        </Link>
      </article>
    </SectionWrapper>
  );
}
