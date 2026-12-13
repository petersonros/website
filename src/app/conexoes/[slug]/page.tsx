// src/app/conexoes/[slug]/page.tsx

import Link from "next/link";
import type { Metadata } from "next";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { EntryDates } from "@/components/EntryDates";
import { getAllEntries, getSlugs } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return getSlugs("conexoes").map((slug) => ({ slug }));
}

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const entry = getAllEntries("conexoes").find((e) => e.slug === slug);
  return { title: entry?.title, description: entry?.summary };
}

export default async function ConexaoPage({ params }: { params: Params }) {
  const { slug } = await params;
  const entry = getAllEntries("conexoes").find((e) => e.slug === slug)!;
  const { default: Post } = await import(`@/content/conexoes/${slug}.mdx`);

  return (
    <SectionWrapper>
      <article className="max-w-3xl mx-auto min-w-0 w-full">
        <nav className="font-mono text-xs text-muted-foreground mb-3">
          <Link href="/conexoes" className="hover:text-primary">
            Conexões
          </Link>
        </nav>
        <h1 className="font-sans text-3xl md:text-4xl font-bold mb-4">{entry.title}</h1>
        <EntryDates entry={entry} />
        <Post />
        <Link href="/conexoes" className="mt-8 mb-4 inline-block text-primary hover:underline">
          ← Voltar para conexões
        </Link>
      </article>
    </SectionWrapper>
  );
}
