// src/data/formacao.ts

/**
 * Grade do curso de ADS, do jeito que o material de estudo está organizado:
 * semestre → disciplina → tema (cada tema é um PDF do curso).
 *
 * Os artigos de estudo ficam em src/content/conhecimento/ads/<slug da disciplina>/
 * e apontam para o tema pelo frontmatter `tema` (o slug gerado a partir do
 * título). Os TCCs ficam em src/content/formacao/<slug da disciplina>/tcc.mdx.
 * Só aparecem no site as disciplinas e temas que têm artigo publicado.
 */

export type Semestre = {
  numero: number;
  /** Ex.: "1º semestre de 2024". */
  periodo: string;
};

export type Disciplina = {
  /** Também é o nome da pasta de conteúdo e o endereço /conhecimento/ads/<slug>. */
  slug: string;
  titulo: string;
  semestre: number;
  temas: string[];
};

export const semestres: Semestre[] = [
  { numero: 1, periodo: "1º semestre de 2024" },
  { numero: 2, periodo: "2º semestre de 2024" },
  { numero: 3, periodo: "1º semestre de 2025" },
  { numero: 4, periodo: "2º semestre de 2025" },
  { numero: 5, periodo: "1º semestre de 2026" },
];

export const disciplinas: Disciplina[] = [
  // 1º semestre
  {
    slug: "arquitetura-de-computadores",
    titulo: "Arquitetura de Computadores",
    semestre: 1,
    temas: [
      "Base Computacional",
      "Componentes de Hardware",
      "Representação de Dados",
      "Lógica Digital",
      "Processamento em Paralelo",
      "Arquitetura CISC x RISC",
    ],
  },
  {
    slug: "desenvolvimento-web",
    titulo: "Desenvolvimento Web em HTML5, CSS, JavaScript e PHP",
    semestre: 1,
    temas: [
      "O Ambiente Internet: Cliente x Servidor e as Tecnologias",
      "Linguagem de Marcação de Hipertexto: HTML",
      "Linguagem de Estilos: CSS",
      "Linguagem JavaScript",
      "Programação de Páginas Dinâmicas com PHP",
      "Integração do PHP com Banco de Dados",
    ],
  },
  {
    slug: "seguranca-da-informacao",
    titulo: "Introdução à Segurança da Informação",
    semestre: 1,
    temas: [
      "Princípios da Segurança e o Ciclo de Vida da Informação",
      "Ameaças e Vulnerabilidades à Segurança da Informação",
      "Normas de Segurança da Informação",
      "Boas Práticas em Segurança da Informação",
      "Gestão de Riscos",
      "Gestão de Continuidade do Negócio",
    ],
  },
  {
    slug: "paradigmas-python",
    titulo: "Paradigmas de Linguagens de Programação em Python",
    semestre: 1,
    temas: [
      "Paradigmas de Linguagem em Python",
      "Python Básico",
      "Python Estruturado",
      "Python Orientado a Objetos",
      "Python em Outros Paradigmas",
    ],
  },
  {
    slug: "pensamento-computacional",
    titulo: "Pensamento Computacional",
    semestre: 1,
    temas: [
      "Introdução aos Princípios Fundamentais da Computação",
      "Fundamentos de Software de Computadores",
      "Pensamento Computacional e Aplicação nas Áreas de Conhecimento",
      "Fundamentos de Hardware",
      "Sistemas Computacionais",
      "Representação de Imagens em Computadores",
      "Manipulação de Imagens Digitais",
      "A Revolução da Inteligência Artificial",
    ],
  },

  // 2º semestre
  {
    slug: "computacao-em-nuvem",
    titulo: "Computação em Nuvem",
    semestre: 2,
    temas: [
      "Fundamentos de Computação em Nuvem",
      "Arquitetura de Computação em Nuvem",
      "Segurança em Computação em Nuvem",
      "Ambiente de Computação em Nuvem: Azure",
      "Ambiente de Computação em Nuvem: AWS",
      "Ambiente de Computação em Nuvem: Google Cloud",
    ],
  },
  {
    slug: "comunicacao-entre-aplicacoes",
    titulo: "Comunicação entre Aplicações",
    semestre: 2,
    temas: [
      "Redes de Computadores e a Internet",
      "Modelo de Referência OSI e Arquitetura TCP/IP",
      "Camadas de Aplicação e Transporte",
      "Desenvolvimento de Aplicações com Sockets",
      "Web Services em Python",
    ],
  },
  {
    slug: "engenharia-de-usabilidade",
    titulo: "Engenharia da Usabilidade",
    semestre: 2,
    temas: [
      "Ergonomia em Interação Humano-Computador",
      "Desenvolvimento de IHC",
      "Avaliação de Interfaces Humano-Computador",
      "Acessibilidade na Web",
    ],
  },
  {
    slug: "estrutura-de-dados",
    titulo: "Estrutura de Dados",
    semestre: 2,
    temas: [
      "Estruturas de Dados: Conceitos e Representação",
      "Estruturas de Dados Heterogêneas",
      "Listas e Ordenação",
      "Modularização",
      "Pilhas e Filas",
      "Algoritmos Avançados",
      "Listas, Pilhas, Filas e Deques",
      "Ordenação",
      "Árvores",
    ],
  },
  {
    slug: "modelagem-uml",
    titulo: "Modelagem de Sistemas em UML",
    semestre: 2,
    temas: [
      "Conceitos Básicos de Modelagem de Sistemas",
      "UML para Modelagem do Domínio",
      "Utilizando UML para Projetar o Software",
      "Estudo de Caso de Modelagem de Sistemas em UML",
      "Introdução a Padrões de Projeto (Design Patterns)",
    ],
  },

  // 3º semestre
  {
    slug: "banco-de-dados",
    titulo: "Banco de Dados",
    semestre: 3,
    temas: [
      "Sistemas de Banco de Dados",
      "Projeto de Banco de Dados: Modelagem Conceitual",
      "Projeto de Banco de Dados: Modelagem Lógica e Física",
      "Criação e Manipulação de Objetos no PostgreSQL",
      "Consultas em uma Tabela no PostgreSQL",
      "Consultas com Várias Tabelas no PostgreSQL",
    ],
  },
  {
    slug: "aplicacoes-python",
    titulo: "Desenvolvimento de Aplicações em Python",
    semestre: 3,
    temas: [
      "RAD",
      "Manipulação de Dados em Arquivos",
      "Python com Banco de Dados",
      "Interface Gráfica com Python",
      "Aplicando RAD",
    ],
  },
  {
    slug: "engenharia-de-software",
    titulo: "Engenharia de Software",
    semestre: 3,
    temas: [
      "Fundamentos de Software e Gerenciamento de Projetos",
      "Fases de Desenvolvimento de Software",
      "Modelos de Processos de Desenvolvimento de Software",
      "Qualidade de Software",
      "Gerenciamento de Configurações",
    ],
  },
  {
    slug: "matematica-e-logica",
    titulo: "Matemática e Lógica",
    semestre: 3,
    temas: [
      "Teoria dos Conjuntos e Princípios da Contagem",
      "Gráficos e Interpretações Gráficas",
      "Aprofundamento de Funções",
      "Cálculo Proposicional",
      "Cálculo de Predicados",
      "Métodos de Demonstração",
      "Resolução de Problemas",
    ],
  },
  {
    slug: "sistemas-operacionais",
    titulo: "Sistemas Operacionais",
    semestre: 3,
    temas: [
      "Conceitos Básicos de Sistemas Operacionais",
      "Processos e Gerência do Processador",
      "Memória",
      "Sistema de Arquivos",
      "Automatizando Tarefas no Linux",
    ],
  },

  // 4º semestre
  {
    slug: "algoritmos-e-complexidade",
    titulo: "Algoritmos e Complexidade",
    semestre: 4,
    temas: [
      "Análise de Algoritmos",
      "Recursividade",
      "Algoritmos de Ordenação Avançados",
      "Algoritmos em Árvores Binárias e Árvores AVL",
      "Algoritmos em Grafos",
    ],
  },
  {
    slug: "cloud-iot-industria-4-0",
    titulo: "Aplicações de Cloud, IoT e Indústria 4.0 em Python",
    semestre: 4,
    temas: [
      "Conceitos de Internet das Coisas",
      "Plataformas de Middleware e Protocolos de Comunicação para IoT",
      "Desenvolvimento de Aplicações com Plataformas de Middleware para IoT em Python",
      "Princípios e Tecnologias da Indústria 4.0",
      "Integração com Sistemas de Cloud para IoT",
    ],
  },
  {
    slug: "software-seguro",
    titulo: "Desenvolvimento de Software Seguro",
    semestre: 4,
    temas: [
      "Princípios de Software Seguro",
      "Questões de Implementação para Software Seguro",
      "Modelagem, Implantação e Verificação de Software Seguro",
      "Emprego de DevSecOps no Ciclo de Vida do Software",
    ],
  },
  {
    slug: "orientacao-a-objetos-java",
    titulo: "Programação Orientada a Objetos em Java",
    semestre: 4,
    temas: [
      "Introdução à Programação Orientada a Objetos",
      "Herança em Java",
      "Polimorfismo em Java",
      "Implementação de Tratamento de Exceções em Java",
      "Programação Paralela em Java: Threads",
      "Integração com Banco de Dados em Java",
    ],
  },
  {
    slug: "big-data-python",
    titulo: "Tópicos de Big Data em Python",
    semestre: 4,
    temas: [
      "Princípios de Big Data",
      "Hadoop e Armazenamento de Dados",
      "Princípios de Desenvolvimento de Spark com Python",
      "Análise de Dados em Python com Pandas",
      "Big Data Analytics",
    ],
  },

  // 5º semestre (os slugs das quatro disciplinas com TCC mantêm os
  // endereços que os TCCs tinham antes da reorganização)
  {
    slug: "analise-de-dados",
    titulo: "Análise de Dados",
    semestre: 5,
    temas: [
      "Análise de Dados Quantitativos",
      "Probabilidade",
      "Variáveis Aleatórias Discretas Unidimensionais",
      "Variáveis Aleatórias Contínuas Unidimensionais",
      "Testes de Hipótese",
      "Modelo Básico de Regressão Linear",
    ],
  },
  {
    slug: "inteligencia-artificial",
    titulo: "Inteligência Artificial para Devs",
    semestre: 5,
    temas: [
      "Fundamentos de Inteligência Artificial",
      "Sistemas de Aprendizado de Máquina",
      "Redes Neurais Artificiais (RNA)",
      "Deep Learning",
      "Visão Computacional e Reconhecimento de Imagem",
    ],
  },
  {
    slug: "padroes-de-projeto-java",
    titulo: "Padrões de Projeto de Software com Java",
    semestre: 5,
    temas: [
      "Padrões GoF de Criação",
      "Padrões GoF Estruturais",
      "Padrões GoF Comportamentais",
      "Padrões GRASP",
      "Tecnologias JPA e JEE",
    ],
  },
  {
    slug: "programacao-mobile-android",
    titulo: "Programação para Dispositivos Móveis em Android",
    semestre: 5,
    temas: [
      "Sintaxe e Componentes do React Native",
      "Interface Gráfica com React Native",
      "Persistência de Dados com React Native",
      "Conexão Remota com React Native",
      "Tópicos Avançados com React Native",
    ],
  },
  {
    slug: "sistemas-informacao-sociedade",
    titulo: "Sistemas de Informação e Sociedade",
    semestre: 5,
    temas: [
      "Sistemas de Informação",
      "O Povo Brasileiro e a Questão do Negro e do Indígena",
      "Meio Ambiente e Sociedade",
      "Fundamentação Histórica dos Direitos Humanos",
    ],
  },
];

/** "Base Computacional" → "base-computacional". */
export function slugify(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getSemestre(numero: number): Semestre {
  const semestre = semestres.find((s) => s.numero === numero);
  if (!semestre) throw new Error(`Semestre ${numero} não está em semestres`);
  return semestre;
}
