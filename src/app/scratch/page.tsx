// src/app/scratch/page.tsx — endereço antigo de /conhecimento/scratch
// (os downloads .sb3 continuam em public/scratch/, no mesmo endereço)

import { LegacyRedirect, legacyMetadata } from "@/components/LegacyRedirect";

export const metadata = legacyMetadata("/conhecimento/scratch/");

export default function ScratchRedirect() {
  return <LegacyRedirect to="/conhecimento/scratch/" />;
}
