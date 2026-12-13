// src/app/conexoes/page.tsx

import Link from "next/link";
import type { Metadata } from "next";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { ShufflingTitle } from "@/components/ShufflingTitle";
import { getAllEntries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Conexões",
  description:
    "Textos sobre os pontos em que a usinagem, a TI, a sala de aula e a computação se encontram.",
};

export default function ConexoesPage() {
  const entries = getAllEntries("conexoes");

  return (
    <SectionWrapper>
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="space-y-4">
          <ShufflingTitle
            text="Conexões"
            className="text-3xl font-bold tracking-tight text-primary"
          />
          <p className="text-lg leading-relaxed">
            Textos sobre os pontos em que meus trabalhos e estudos se
            encontram: a precisão e o pensamento de processo da usinagem, a TI,
            a sala de aula e a computação.
          </p>
        </div>

        <div className="space-y-4">
          {entries.map((entry) => (
            <Link
              key={entry.slug}
              href={`/conexoes/${entry.slug}`}
              className="hover-accent-border block rounded-lg border border-border bg-card p-5 hover:shadow-lg transition-all"
            >
              <h2 className="text-xl font-semibold mb-2">{entry.title}</h2>
              <p className="text-muted-foreground text-sm">{entry.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
