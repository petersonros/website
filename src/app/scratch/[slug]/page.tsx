// src/app/scratch/[slug]/page.tsx — endereços antigos de /conhecimento/scratch/<slug>

import type { Metadata } from "next";
import { LegacyRedirect, legacyMetadata } from "@/components/LegacyRedirect";

export const dynamicParams = false;

/** Capítulos publicados antes da mudança para /conhecimento/scratch (dez/2026). */
const LEGACY_SLUGS = [
  "capitulo-1-pacman-movimento",
  "capitulo-2-pontinhos-grade",
  "capitulo-3-mensagens-vitamina",
  "capitulo-4-variavel-pontos",
  "capitulo-5-fantasma-posso-movimento",
  "capitulo-6-fantasma-perseguir-fugir",
  "capitulo-7-duplicar-fantasmas",
];

export function generateStaticParams() {
  return LEGACY_SLUGS.map((slug) => ({ slug }));
}

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return legacyMetadata(`/conhecimento/scratch/${(await params).slug}/`);
}

export default async function ScratchEntryRedirect({ params }: { params: Params }) {
  return <LegacyRedirect to={`/conhecimento/scratch/${(await params).slug}/`} />;
}
