// src/components/formacao/CardLink.tsx

import Link from "next/link";

/** Card clicável usado nas listas de Formação. */
export function CardLink({
  href,
  label,
  title,
  description,
}: {
  href: string;
  label: string;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="hover-accent-border block h-full rounded-lg border border-border bg-card p-4 hover:shadow-lg transition-all"
    >
      <div className="font-mono text-xs uppercase tracking-wide text-primary mb-1">
        {label}
      </div>
      <div className="font-semibold mb-1">{title}</div>
      <p className="text-sm text-muted-foreground">{description}</p>
    </Link>
  );
}
