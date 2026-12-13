// src/app/tutoriais/[slug]/page.tsx — endereços antigos de /conhecimento/<slug>

import type { Metadata } from "next";
import { LegacyRedirect, legacyMetadata } from "@/components/LegacyRedirect";

export const dynamicParams = false;

/** Tutoriais publicados antes da mudança para /conhecimento (dez/2026). */
const LEGACY_SLUGS = [
  "apt-instalando-programas",
  "deploy-gratuito",
  "git-multiplas-contas",
  "organizacao-repositorios-estudo",
  "winget-instalando-programas",
  "winget-script-pos-formatacao",
];

export function generateStaticParams() {
  return LEGACY_SLUGS.map((slug) => ({ slug }));
}

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return legacyMetadata(`/conhecimento/${(await params).slug}/`);
}

export default async function TutorialRedirect({ params }: { params: Params }) {
  return <LegacyRedirect to={`/conhecimento/${(await params).slug}/`} />;
}
