// src/app/formacao/[disciplina]/[artigo]/page.tsx
//
// Página dos TCCs. Também gera os endereços antigos dos artigos de estudo,
// que redirecionam para /conhecimento/ads/<disciplina>/<artigo>.

import Link from "next/link";
import type { Metadata } from "next";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { EntryDates } from "@/components/EntryDates";
import { LegacyRedirect, legacyMetadata } from "@/components/LegacyRedirect";
import { getTccEntries, LEGACY_ESTUDOS } from "@/lib/formacao";

export const dynamicParams = false;

export function generateStaticParams() {
  const tccs = getTccEntries().map((e) => ({
    disciplina: e.disciplina.slug,
    artigo: e.slug,
  }));
  const antigos = Object.entries(LEGACY_ESTUDOS).flatMap(([disciplina, artigos]) =>
    artigos.map((artigo) => ({ disciplina, artigo })),
  );
  return [...tccs, ...antigos];
}

type Params = Promise<{ disciplina: string; artigo: string }>;

async function resolve(params: Params) {
  const { disciplina, artigo } = await params;
  const tcc = getTccEntries().find(
    (e) => e.disciplina.slug === disciplina && e.slug === artigo,
  );
  return { tcc, destino: `/conhecimento/ads/${disciplina}/${artigo}/` };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { tcc, destino } = await resolve(params);
  if (!tcc) return legacyMetadata(destino);
  return { title: tcc.title, description: tcc.summary };
}

export default async function TccPage({ params }: { params: Params }) {
  const { tcc, destino } = await resolve(params);
  if (!tcc) return <LegacyRedirect to={destino} />;

  // O bundler só resolve o import com variáveis simples no caminho.
  const { disciplina: pasta, artigo } = await params;
  const { default: Post } = await import(`@/content/formacao/${pasta}/${artigo}.mdx`);

  return (
    <SectionWrapper>
      <article className="max-w-3xl mx-auto min-w-0 w-full">
        <nav className="font-mono text-xs text-muted-foreground mb-3">
          <Link href="/formacao" className="hover:text-primary">
            Formação
          </Link>
          {" / "}TCC · {tcc.disciplina.titulo}
        </nav>
        <h1 className="font-sans text-3xl md:text-4xl font-bold mb-4">{tcc.title}</h1>
        <EntryDates entry={tcc} periodo={tcc.periodo} />
        <Post />

        <Link href="/formacao" className="mt-8 inline-block text-primary hover:underline">
          ← Voltar para formação
        </Link>
      </article>
    </SectionWrapper>
  );
}
