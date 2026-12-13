// src/components/ui/ProjectCase.tsx

import type { Project } from "@/types";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const STATUS_STYLES: Record<Project["status"], string> = {
  "EM USO": "status-badge--primary text-primary",
  DEPLOY: "status-badge--primary text-primary",
  "SPRINT 1": "bg-muted text-muted-foreground border-border",
};

const BLOCOS = [
  { key: "problema", label: "problema" },
  { key: "solucao", label: "solução" },
  { key: "resultado", label: "resultado" },
] as const;

/** Projeto apresentado como caso: problema, solução e resultado. */
export function ProjectCase(project: Project) {
  const { title, description, technologies, status, repoUrl, liveDemoUrl } = project;

  return (
    <article className="hover-accent-border rounded-2xl border border-border bg-card text-foreground shadow-sm transition-all duration-300 hover:shadow-lg p-6 space-y-5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
          REPO
        </span>
        <span
          className={`font-mono text-[10px] uppercase tracking-wide border rounded-full px-2 py-0.5 ${STATUS_STYLES[status]}`}
        >
          {status}
        </span>
      </div>

      <div>
        <h2 className="text-xl sm:text-2xl font-semibold mb-2 leading-tight">{title}</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </div>

      <dl className="grid gap-4 md:grid-cols-3">
        {BLOCOS.map(({ key, label }) => (
          <div key={key} className="rounded-lg border border-border p-4">
            <dt className="font-mono text-xs uppercase tracking-wide text-primary mb-2">
              {label}
            </dt>
            <dd className="text-sm leading-relaxed">{project[key]}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, index) => (
            <span
              key={`${tech.name}-${index}`}
              className="font-mono text-[11px] text-muted-foreground border border-border rounded px-2 py-0.5 inline-flex items-center gap-1"
            >
              {tech.icon && <tech.icon />}
              {tech.name}
            </span>
          ))}
        </div>
        {(liveDemoUrl || repoUrl) && (
          <div className="flex gap-4 items-center text-2xl">
            {liveDemoUrl && (
              <a
                href={liveDemoUrl}
                className="text-muted-foreground hover:text-primary transition-colors"
                target="_blank"
                rel="noreferrer"
                title="Ver demo ao vivo"
              >
                <FaExternalLinkAlt />
              </a>
            )}
            {repoUrl && (
              <a
                href={repoUrl}
                className="text-muted-foreground hover:text-primary transition-colors"
                target="_blank"
                rel="noreferrer"
                title="Ver repositório"
              >
                <FaGithub />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
