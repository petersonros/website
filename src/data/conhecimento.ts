// src/data/conhecimento.ts

import type { Assunto } from "@/types";

/**
 * Assuntos de Conhecimento, na ordem em que aparecem na página.
 * Cada artigo de src/content/conhecimento/ aponta para um deles pelo
 * frontmatter `assunto`. Assunto sem artigo publicado não aparece.
 */
export const assuntos: { slug: Assunto; titulo: string; descricao: string }[] = [
  { slug: "git", titulo: "Git", descricao: "Versionamento, contas e organização de repositórios." },
  { slug: "sistemas", titulo: "Sistemas", descricao: "Linux e Windows no dia a dia: pacotes, terminal e automação." },
  { slug: "python", titulo: "Python", descricao: "Scripts e ferramentas em Python." },
  { slug: "web", titulo: "Web", descricao: "Hospedagem, deploy e desenvolvimento web." },
  { slug: "react", titulo: "React", descricao: "Componentes, estado e animação na prática." },
];

/** Subseções com páginas próprias, listadas depois dos assuntos. */
export const subsecoes = [
  {
    href: "/conhecimento/ads",
    label: "ADS",
    titulo: "Análise e Desenvolvimento de Sistemas",
    descricao: "Um artigo por tema estudado no curso.",
  },
  {
    href: "/conhecimento/scratch",
    label: "Tecnologia educacional",
    titulo: "Scratch",
    descricao: "Material de aula de Scratch, capítulo por capítulo.",
  },
];
