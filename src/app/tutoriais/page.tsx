// src/app/tutoriais/page.tsx — endereço antigo de /conhecimento

import { LegacyRedirect, legacyMetadata } from "@/components/LegacyRedirect";

export const metadata = legacyMetadata("/conhecimento/");

export default function TutoriaisRedirect() {
  return <LegacyRedirect to="/conhecimento/" />;
}
