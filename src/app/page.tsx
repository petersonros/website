import Link from "next/link";
import { FolderGit2, BookOpen, Waypoints } from "lucide-react";
import { HeroSection } from "@/components/sections/HeroSection";

const destaques = [
  {
    href: "/projetos",
    label: "Projetos ativos",
    description: "Conquista e PDF Search: o problema, a solução e o resultado de cada um.",
    icon: FolderGit2,
  },
  {
    href: "/conhecimento",
    label: "Conhecimento",
    description: "Git, sistemas, web, React, ADS e Scratch, organizados por assunto.",
    icon: BookOpen,
  },
  {
    href: "/conexoes",
    label: "Conexões",
    description: "Onde a usinagem, a sala de aula e a computação se encontram.",
    icon: Waypoints,
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <section className="py-16 px-4 bg-background text-foreground border-t border-border">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-3 gap-6">
          {destaques.map(({ href, label, description, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="hover-accent-border w-full rounded-lg border border-border bg-card p-6 hover:shadow-lg transition-all"
            >
              <Icon className="text-primary mb-3" size={28} />
              <div className="font-semibold text-lg mb-1">{label}</div>
              <p className="text-sm text-muted-foreground">{description}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
