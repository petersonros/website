// src/types/index.ts

import { ReactElement } from "react";
import { JSXElementConstructor } from "react";

export type Technology = {
  icon?: () => ReactElement;
  name: string;
};

export type TechnologyIcon = ReactElement | JSXElementConstructor<object>;

export type ProjectStatus = "EM USO" | "DEPLOY" | "SPRINT 1";

export type ProjectCardProps = {
  id: number;
  title: string;
  description: string;
  technologies: Technology[];
  status: ProjectStatus;
  repoUrl?: string;
  liveDemoUrl?: string;
  link: string;
  slug: string;
};

export type Project = ProjectCardProps;

/** "rascunho" fica fora do build: sem página, listagem ou sitemap. */
export type ContentStatus = "em-breve" | "publicado" | "rascunho";
export type ContentKind = "tutorial" | "relato";
export type ScratchCategory = "movement" | "control" | "operators";

export type ContentEntryMeta = {
  slug: string;
  title: string;
  summary: string;
  /** Data real de publicação (AAAA-MM-DD). */
  date: string;
  /** Última mudança relevante após a publicação (AAAA-MM-DD). */
  updated?: string;
  /** Quando o conteúdo foi estudado ou feito, ex.: "Estudado no 1º semestre de 2024". */
  periodo?: string;
  /** Série à qual o artigo pertence e sua posição nela. */
  serie?: string;
  ordem?: number;
  status: ContentStatus;
  kind?: ContentKind;
  tags?: string[];
  category?: ScratchCategory;
  aula?: number;
  sb3Download?: string;
  project?: string;
};

export type ShufflingTitleProps = {
  text: string;
  className?: string;
  delay?: number;
};

export type SectionWrapperProps = {
  children?: React.ReactNode;
  className?: string;
  id?: string;
};

export type SectionProps = React.HTMLAttributes<HTMLDivElement> & {
  id?: string;
  children: React.ReactNode;
};
