// src/app/formacao/[disciplina]/page.tsx
//
// Endereços antigos das páginas de disciplina. Hoje a disciplina com TCC
// aponta direto para o TCC, e a com artigos de estudo para Conhecimento › ADS.

import type { Metadata } from "next";
import { LegacyRedirect, legacyMetadata } from "@/components/LegacyRedirect";
import { getTccEntries, LEGACY_ESTUDOS } from "@/lib/formacao";

export const dynamicParams = false;

function destinos(): Record<string, string> {
  const map: Record<string, string> = {};
  for (const slug of Object.keys(LEGACY_ESTUDOS)) map[slug] = `/conhecimento/ads/${slug}/`;
  for (const tcc of getTccEntries()) map[tcc.disciplina.slug] = `${tcc.href}/`;
  return map;
}

export function generateStaticParams() {
  return Object.keys(destinos()).map((disciplina) => ({ disciplina }));
}

type Params = Promise<{ disciplina: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return legacyMetadata(destinos()[(await params).disciplina]);
}

export default async function DisciplinaRedirect({ params }: { params: Params }) {
  return <LegacyRedirect to={destinos()[(await params).disciplina]} />;
}
