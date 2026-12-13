import type { MetadataRoute } from "next";
import { SITE_URL, STATIC_ROUTES } from "@/lib/site";
import { getAllEntries } from "@/lib/content";
import { getFormacaoEntries, getEstudoEntries } from "@/lib/formacao";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const dynamicRoutes = [
    ...getAllEntries("conhecimento").map((entry) => `/conhecimento/${entry.slug}/`),
    ...getAllEntries("conexoes").map((entry) => `/conexoes/${entry.slug}/`),
    ...getAllEntries("scratch").map((entry) => `/conhecimento/scratch/${entry.slug}/`),
    ...new Set(getEstudoEntries().map((e) => `/conhecimento/ads/${e.disciplina.slug}/`)),
    ...getFormacaoEntries().map((entry) => `${entry.href}/`),
  ];

  return [...STATIC_ROUTES, ...dynamicRoutes].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified,
  }));
}
