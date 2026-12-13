// src/app/conhecimento/[slug]/page.tsx

import Link from "next/link";
import type { Metadata } from "next";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { getAllEntries, getSlugs } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return getSlugs("conhecimento").map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getAllEntries("conhecimento").find((e) => e.slug === slug);
  return { title: entry?.title, description: entry?.summary };
}

export default async function ConhecimentoEntryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getAllEntries("conhecimento").find((e) => e.slug === slug);
  const { default: Post } = await import(`@/content/conhecimento/${slug}.mdx`);

  return (
    <SectionWrapper>
      <article className="max-w-3xl mx-auto min-w-0 w-full">
        <h1 className="font-sans text-3xl md:text-4xl font-bold mb-4">
          {entry?.title}
        </h1>
        <Post />
        <Link
          href="/conhecimento"
          className="mt-8 mb-4 inline-block text-primary hover:underline"
        >
          ← Voltar para conhecimento
        </Link>
      </article>
    </SectionWrapper>
  );
}
