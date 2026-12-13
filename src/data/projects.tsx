// src/data/projects.tsx
//
// Só projetos ativos. Os textos de problema/solução/resultado são um
// rascunho inicial (dez/2026), a revisar com relatos reais de uso.

import type { Project } from "@/types";
import { Icons } from "@/components/ui/Icon";

export const projects: Project[] = [
  {
    id: 10,
    title: "Conquista",
    description:
      "Sistema de agendamento de horários da sala de informática do colégio (sala-informatica) + CLI PowerShell de gestão da sala (conquista-cli).",
    technologies: [
      { icon: Icons.Next, name: "Next.js 14" },
      { icon: Icons.Ts, name: "TypeScript" },
      { name: "Prisma" },
      { name: "Neon PostgreSQL" },
      { name: "Vercel" },
      { name: "NextAuth" },
    ],
    problema:
      "A sala de informática do colégio é dividida entre várias turmas e professores. Sem um lugar único para reservar horários, os conflitos aparecem em cima da hora, e manter as máquinas da sala organizadas dependia de tarefas manuais repetidas.",
    solucao:
      "Um sistema web de agendamento, com login, em que cada professor reserva seus horários e vê a ocupação da sala. Junto dele, uma CLI em PowerShell automatiza tarefas de gestão das máquinas da sala.",
    resultado:
      "Em uso no colégio. A agenda da sala passou a ficar num só lugar, visível para todos, e as tarefas repetitivas de manutenção viraram comandos.",
    status: "EM USO",
    slug: "conquista",
    link: "",
  },
  {
    id: 12,
    title: "PDF Search",
    description:
      "Busca local por linguagem natural nos materiais dos 5 semestres do curso de ADS.",
    technologies: [
      { name: "Python" },
      { name: "Ollama" },
      { name: "Mistral" },
    ],
    problema:
      "O material do curso de ADS são 138 PDFs, um por tema, espalhados por 25 disciplinas e 5 semestres. Lembrar em qual deles um assunto foi explicado, para revisar ou escrever sobre ele, era procurar arquivo por arquivo.",
    solucao:
      "Uma ferramenta em Python que lê os PDFs e responde perguntas em linguagem natural, usando um modelo de linguagem (Mistral) rodando localmente com Ollama. Nada sai da máquina.",
    resultado:
      "Em uso na revisão do material e na escrita dos artigos de ADS deste site: em vez de abrir PDF por PDF, faço a pergunta e chego ao trecho certo.",
    status: "EM USO",
    slug: "pdf-search",
    link: "",
  },
];
