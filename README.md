# ✨ Peterson — Site Pessoal
Site pessoal desenvolvido com **Next.js**, **TypeScript** e **Tailwind CSS**: perfil profissional que conecta usinagem CNC, TI, desenvolvimento e tecnologia educacional, com projetos ativos, base de conhecimento técnico e formação em Análise e Desenvolvimento de Sistemas.

O projeto foi planejado com foco em:

- Arquitetura limpa e componentes reutilizáveis
- Experiência responsiva e agradável em qualquer dispositivo
- Sistema de design próprio (paleta cianotipo + acento âmbar, Space Grotesk + IBM Plex Mono)
- Conteúdo local em MDX, versionado no próprio repositório — sem backend
- Estrutura pronta para expansão com novas funcionalidades e conteúdos

## 📌 Seções

- ✅ **Início** — Hero com painel `sobre.yaml` estilo editor de código, e-mail de contato e três destaques (Projetos, Conhecimento, Conexões)
- ✅ **Sobre** (`/sobre`) — trajetória contada por competências: indústria, TI, ADS e tecnologia educacional
- ✅ **Conhecimento** (`/conhecimento`) — artigos técnicos por assunto (Git, Sistemas, Python, Web), mais as subseções:
  - **ADS** (`/conhecimento/ads`) — um artigo por tema estudado no curso
  - **Scratch** (`/conhecimento/scratch`) — material de aula, cards nas cores oficiais das categorias do Scratch
- ✅ **Conexões** (`/conexoes`) — textos sobre os pontos em que usinagem, TI, sala de aula e computação se encontram
- ✅ **Projetos** (`/projetos`) — projetos ativos, com problema, solução e resultado
- ✅ **Formação** (`/formacao`) — TCCs e trajetória acadêmica do curso de ADS
- ✅ **Rodapé fixo** com ícones de redes sociais e botão "Voltar ao topo"

## 🛠️ Tecnologias e Ferramentas

- [Next.js](https://nextjs.org/) — Framework React para aplicações modernas
- [TypeScript](https://www.typescriptlang.org/) — Tipagem estática para maior segurança
- [Tailwind CSS](https://tailwindcss.com/) — Utilitários para estilização rápida e responsiva
- [@next/mdx](https://www.npmjs.com/package/@next/mdx) + [gray-matter](https://www.npmjs.com/package/gray-matter) — conteúdo local em MDX com frontmatter
- [React Icons](https://react-icons.github.io/react-icons/) / [Lucide](https://lucide.dev/) — Ícones

## 🚀 Como rodar localmente

Clone o repositório
```
git clone https://github.com/petersonros/website.git
```
Acesse a pasta
```
cd website
```
Instale as dependências
```
npm install
```
Inicie o servidor de desenvolvimento
```
npm run dev
```

O site fica em `http://localhost:3000`.

### Adicionando conteúdo

Todo post é um arquivo `.mdx` com frontmatter `title`, `summary`, `date`, `status` (`em-breve` | `publicado` | `rascunho`; rascunho fica fora do build). Publicar um post novo = adicionar o arquivo e commitar.

| Seção | Pasta | Frontmatter extra |
|---|---|---|
| Conhecimento | `src/content/conhecimento/` | `assunto` (`git` \| `sistemas` \| `python` \| `web` \| `react`, ver `src/data/conhecimento.ts`), `kind` (`tutorial` \| `relato`) |
| Scratch | `src/content/conhecimento/scratch/` | `category` (`movement` \| `control` \| `operators`), `project`, `aula`, `sb3Download` |
| Conexões | `src/content/conexoes/` | — |
| ADS | `src/content/conhecimento/ads/<disciplina>/` | `tema`, `ordem` |
| TCCs | `src/content/formacao/<disciplina>/tcc.mdx` | `tipo: "tcc"` |

ADS segue a grade do curso: semestre → disciplina → tema, definida em `src/data/formacao.ts`. Cada artigo de estudo aponta para o tema pelo slug (ex.: `base-computacional`) e tem `ordem` dentro do tema; um TCC fora de `src/content/formacao/` (ou um artigo de estudo dentro dela) quebra o build. O período ("Estudado no 1º semestre de 2024") vem do semestre da disciplina. `date` é a data real de publicação e `updated` só entra para mudanças relevantes depois de publicado. Disciplinas sem artigo publicado não aparecem no site.

### Endereços antigos

O GitHub Pages não faz redirecionamento no servidor, e o `redirects` do `next.config` não funciona com export estático. Os endereços de antes da reorganização (dez/2026) — `/tutoriais/...`, `/scratch/...` e os artigos de estudo em `/formacao/<disciplina>/<artigo>` — são páginas geradas com `LegacyRedirect` (meta refresh + canonical + noindex), a partir de listas fixas de slugs. Não remova essas rotas: links já compartilhados dependem delas.

## 🌐 Deploy

O site é publicado **exclusivamente no GitHub Pages**, no domínio próprio `https://petersonros.com`.

O deploy é automático: a cada `push` na branch `main`, o workflow
`.github/workflows/deploy.yml` roda `next build` (export estático em `out/`) e
publica via GitHub Pages.

Pré-requisitos: em **Settings → Pages**, definir _Source_ como
**GitHub Actions** e o campo **Custom domain** como `petersonros.com`.

Para gerar o build estático localmente:

```
npm run build     # gera out/
```

## 💡 Futuras melhorias

* Mais artigos de ADS (um ou mais por tema estudado) e textos de Conexões
* Internacionalização (i18n)
* Acessibilidade refinada (a11y)

## 👨‍💻 Autor
Desenvolvido por **Peterson**, com **Orion** e **Claude Code** como ferramentas de apoio técnico para acelerar o desenvolvimento.
