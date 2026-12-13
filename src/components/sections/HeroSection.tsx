import Link from "next/link";

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-background text-foreground
                 min-h-screen py-32 flex flex-col items-center justify-center px-4"
    >
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] rounded-full blur-[120px]"
        style={{ backgroundColor: "rgba(227, 168, 87, 0.55)" }}
      />

      <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10 lg:gap-16 w-full max-w-5xl min-w-0">
        <div className="text-center lg:text-left lg:flex-1 min-w-0 w-full">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 break-words">
            Olá, eu sou Peterson
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 break-words">
            <strong>Tecnologia com olhar de processo.</strong> Da precisão da
            usinagem CNC à TI, ao desenvolvimento de sistemas e ao ensino de
            programação.
          </p>
          <p className="mt-4 text-sm md:text-base text-muted-foreground max-w-2xl mx-auto lg:mx-0 break-words">
            Quer trocar ideias sobre tecnologia, projetos ou educação? Escreva
            para{" "}
            <a
              href="mailto:contato@petersonros.com"
              className="text-primary hover:underline underline-offset-2"
            >
              contato@petersonros.com
            </a>
          </p>
          <Link
            href="/sobre"
            className="hover-glow inline-block mt-6 font-mono text-sm text-primary hover:underline underline-offset-2"
          >
            cat sobre-mim.md →
          </Link>
        </div>

        {/* Painel "sobre" estilo editor de código (CONTEXTO §10) */}
        <div className="w-full max-w-md min-w-0 text-left rounded-lg border border-border bg-card shadow-xl overflow-hidden lg:flex-1 lg:shrink-0">
          <div className="hero-editor-bar flex items-center gap-1.5 px-4 py-2.5 border-b border-border">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            <span className="ml-3 font-mono text-xs text-muted-foreground">
              sobre.yaml
            </span>
          </div>
          <pre className="font-mono text-sm leading-relaxed px-5 py-4 whitespace-pre-wrap break-words overflow-x-hidden">
            <code>
              <span className="text-muted-foreground">nome:</span>{" "}
              <span className="text-foreground">Peterson (Peter)</span>
              {"\n"}
              <span className="text-muted-foreground">local:</span>{" "}
              <span className="text-foreground">Indaiatuba, SP</span>
              {"\n"}
              <span className="text-muted-foreground">formacao:</span>{" "}
              <span className="text-primary">
                Análise e Desenvolvimento de Sistemas
              </span>
              {"\n"}
              <span className="text-muted-foreground">atuacao:</span>
              {"\n"}
              {"  "}
              <span className="text-foreground">- tecnologia educacional</span>
              {"\n"}
              {"  "}
              <span className="text-foreground">- aulas de Scratch</span>
              {"\n"}
              <span className="text-muted-foreground">trajetoria:</span>
              {"\n"}
              {"  "}
              <span className="text-foreground">
                - 20+ anos em usinagem/CNC
              </span>
              {"\n"}
              {"  "}
              <span className="text-foreground">- 6+ anos atuando em TI</span>
              {"\n"}
              {"  "}
              <span className="text-foreground">
                - Apaixonado por tecnologia desde os anos 90
              </span>
              {"\n"}
              <span className="text-muted-foreground">stack:</span>
              {"\n"}
              {"  "}
              <span className="text-foreground">- Next.js</span>
              {"\n"}
              {"  "}
              <span className="text-foreground">- TypeScript</span>
              {"\n"}
              {"  "}
              <span className="text-foreground">- Python</span>
              {"\n"}
              {"  "}
              <span className="text-foreground">- PowerShell</span>
              {"\n"}
              {"  "}
              <span className="text-foreground">- Linux</span>
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}
