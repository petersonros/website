// src/app/projetos/page.tsx

import type { Metadata } from "next";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { ShufflingTitle } from "@/components/ShufflingTitle";
import { ProjectCase } from "@/components/ui/ProjectCase";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projetos",
  description: "Projetos ativos de Peterson: o problema, a solução e o resultado de cada um.",
};

export default function ProjetosPage() {
  return (
    <SectionWrapper>
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="space-y-4">
          <ShufflingTitle
            text="Projetos"
            className="text-3xl font-bold tracking-tight text-primary"
          />
          <p className="text-lg text-muted-foreground">
            Projetos ativos, em uso no dia a dia.
          </p>
        </div>
        <div className="space-y-6">
          {projects.map((project) => (
            <ProjectCase key={project.id} {...project} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
