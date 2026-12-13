// src/components/LegacyRedirect.tsx

import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";

/**
 * O GitHub Pages não faz redirecionamento no servidor, e o `redirects` do
 * next.config não funciona com `output: "export"`. Endereços antigos viram
 * páginas estáticas com meta refresh (funciona mesmo sem JavaScript),
 * canonical apontando para o novo endereço e noindex.
 */
export function legacyMetadata(to: string): Metadata {
  return {
    title: "Página movida",
    robots: { index: false, follow: true },
    alternates: { canonical: `${SITE_URL}${to}` },
  };
}

export function LegacyRedirect({ to }: { to: string }) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <section className="pt-32 pb-20 px-4 text-center">
        <p className="font-mono text-sm text-muted-foreground">
          Esta página mudou de endereço:{" "}
          <Link href={to} className="text-primary hover:underline">
            {to}
          </Link>
        </p>
      </section>
    </>
  );
}
