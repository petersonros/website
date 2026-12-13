import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { ContentEntryMeta } from "@/types";

/** Formação tem subpastas por disciplina: ver src/lib/formacao.ts. */
export type ContentSection = "conhecimento" | "scratch" | "conexoes";

const SECTION_DIRS: Record<ContentSection, string[]> = {
  conhecimento: ["conhecimento"],
  scratch: ["conhecimento", "scratch"],
  conexoes: ["conexoes"],
};

function sectionDir(section: ContentSection) {
  return path.join(process.cwd(), "src", "content", ...SECTION_DIRS[section]);
}

/** Lê o frontmatter dos .mdx de uma seção (exceto rascunhos). Só roda em build/server. */
export function getAllEntries(section: ContentSection): ContentEntryMeta[] {
  const dir = sectionDir(section);
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));

  const entries = files.map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const raw = fs.readFileSync(path.join(dir, file), "utf8");
    const { data } = matter(raw);
    return { slug, ...data } as ContentEntryMeta;
  });

  return entries
    .filter((entry) => entry.status !== "rascunho")
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getSlugs(section: ContentSection): string[] {
  return getAllEntries(section).map((entry) => entry.slug);
}
