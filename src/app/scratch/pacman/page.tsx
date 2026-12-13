// src/app/scratch/pacman/page.tsx — endereço antigo de /conhecimento/scratch/pacman

import { LegacyRedirect, legacyMetadata } from "@/components/LegacyRedirect";

export const metadata = legacyMetadata("/conhecimento/scratch/pacman/");

export default function PacmanRedirect() {
  return <LegacyRedirect to="/conhecimento/scratch/pacman/" />;
}
