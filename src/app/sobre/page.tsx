// src/app/sobre/page.tsx

import Link from "next/link";
import type { Metadata } from "next";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { ShufflingTitle } from "@/components/ShufflingTitle";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Peterson: mais de 20 anos de usinagem CNC e análise de processos, TI, formação em Análise e Desenvolvimento de Sistemas e tecnologia educacional.",
};

const linkClass = "text-primary hover:underline underline-offset-2";

export default function SobrePage() {
  return (
    <SectionWrapper>
      <div className="max-w-3xl mx-auto space-y-6">
        <ShufflingTitle
          text="Sobre Mim"
          className="text-3xl font-bold tracking-tight text-primary"
        />

        <p className="text-lg leading-relaxed">
          Olá! Meu nome é <strong>Peterson</strong> (Peter), de Indaiatuba/SP.
          Gosto de tecnologia desde a infância, com interesses fortes em
          eletrônica, administração de sistemas Linux e hardware DIY. O que
          une tudo o que fiz até aqui é um jeito de trabalhar: entender o
          processo antes de mexer nele.
        </p>

        <h2 className="pt-4 font-mono text-sm uppercase tracking-wide text-muted-foreground">
          Precisão e processo
        </h2>
        <p className="text-lg leading-relaxed">
          Foram mais de <strong>20 anos na indústria de usinagem</strong>, em
          três empresas. Comecei no chão de fábrica e fui avançando até a{" "}
          <strong>análise de processos</strong> em micro usinagem CNC:
          desenhar peças, gerar os programas, simular em CAD antes de qualquer
          coisa ir para a produção. Foi ali que aprendi a trabalhar com
          tolerâncias de milésimo, a desconfiar do que não foi testado e a
          olhar para um processo que funciona procurando o que ainda dá para
          melhorar.
        </p>

        <h2 className="pt-4 font-mono text-sm uppercase tracking-wide text-muted-foreground">
          Tecnologia da informação
        </h2>
        <p className="text-lg leading-relaxed">
          Depois veio a <strong>TI</strong>, em cerca de 6 anos de trabalho
          técnico: hardware, manutenção, sistemas e o atendimento a quem
          depende do computador para trabalhar. O gosto por automatizar o que
          se repete vem daí, e boa parte do que está em{" "}
          <Link href="/conhecimento" className={linkClass}>
            Conhecimento
          </Link>{" "}
          nasceu de problemas reais desse dia a dia.
        </p>

        <h2 className="pt-4 font-mono text-sm uppercase tracking-wide text-muted-foreground">
          Desenvolvimento de sistemas
        </h2>
        <p className="text-lg leading-relaxed">
          Nesse período me formei em{" "}
          <strong>Análise e Desenvolvimento de Sistemas</strong> (ADS), entre
          2024 e 2026. O curso deu nome e método ao que eu já fazia por
          intuição, e hoje desenvolvo ferramentas para problemas concretos,
          como as que estão em{" "}
          <Link href="/projetos" className={linkClass}>
            Projetos
          </Link>
          . A trajetória do curso e os TCCs estão em{" "}
          <Link href="/formacao" className={linkClass}>
            Formação
          </Link>
          .
        </p>

        <h2 className="pt-4 font-mono text-sm uppercase tracking-wide text-muted-foreground">
          Tecnologia educacional
        </h2>
        <p className="text-lg leading-relaxed">
          Atualmente colaboro com um colégio, dando suporte às aulas de
          informática e ensinando programação com Scratch. Ensinar é outro
          jeito de organizar um processo: dividir o problema em partes que se
          possa construir e testar, uma aula de cada vez.
        </p>

        <p className="text-lg leading-relaxed pt-4">
          Os pontos em que essas experiências se encontram viram textos em{" "}
          <Link href="/conexoes" className={linkClass}>
            Conexões
          </Link>
          . Este site é um projeto pessoal, feito com <strong>Next.js</strong>,{" "}
          <strong>TypeScript</strong> e <strong>Tailwind CSS</strong>.
        </p>
      </div>
    </SectionWrapper>
  );
}
