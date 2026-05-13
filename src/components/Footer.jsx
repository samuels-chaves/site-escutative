function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#030712] text-white">
      {/* FUNDO */}
      <div className="absolute inset-0">
        {/* glow */}
        <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-[#51bfff]/10 blur-[140px]" />

        {/* grid */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:90px_90px]" />
        </div>
      </div>

      {/* CONTAINER */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-28 pb-12">
        {/* TOPO */}
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-20 items-start">
          {/* ESQUERDA */}
          <div>
            {/* LOGO */}
            <div className="flex items-center gap-4">
              <div
                className="
                  w-14
                  h-14
                  rounded-2xl
                  bg-[#51bfff]
                  flex
                  items-center
                  justify-center
                  text-[#07111B]
                  text-2xl
                  font-black
                  shadow-[0_0_40px_rgba(81,191,255,0.25)]
                "
              >
                E
              </div>

              <div>
                <h2 className="text-3xl font-black tracking-tight">
                  Escutative
                </h2>

                <p className="text-sm uppercase tracking-[0.25em] text-[#51bfff] mt-1">
                  Escuta Inteligente
                </p>
              </div>
            </div>

            {/* TEXO */}
            <p className="mt-10 text-xl leading-relaxed text-white/65 max-w-2xl">
              Estrutura educacional voltada à observação da aprendizagem,
              apoiando escolas na compreensão de sinais que impactam o
              desenvolvimento dos estudantes.
            </p>

            {/* FRASE */}
            <div className="mt-16">
              <h3
                className="
                  text-4xl
                  md:text-6xl
                  font-black
                  leading-[1]
                  tracking-[-0.04em]
                  max-w-4xl
                "
              >
                Aprendizagem exige
                <br />
                <span className="text-[#51bfff]">observação antes</span>
                <br />
                da decisão.
              </h3>
            </div>
          </div>

          {/* DIREITA */}
          <div className="grid sm:grid-cols-2 gap-12">
            {/* NAVEGAÇÃO */}
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-[#51bfff]">
                Navegação
              </p>

              <div className="mt-8 flex flex-col gap-5">
                {[
                  "Sobre",
                  "Método",
                  "Para Escolas",
                  "Conteúdos",
                  "Contato",
                ].map((item, i) => (
                  <a
                    key={i}
                    href={`#${item.toLowerCase().replace(/\s/g, "")}`}
                    className="
                      text-white/65
                      hover:text-white
                      transition-all
                      duration-300
                      text-lg
                    "
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>

            {/* INSTITUCIONAL */}
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-[#51bfff]">
                Institucional
              </p>

              <p className="mt-8 text-white/65 leading-relaxed">
                Atendimento voltado para equipes pedagógicas e instituições de
                ensino.
              </p>

              <div className="mt-10 border border-white/10 rounded-[28px] p-6 bg-white/[0.03]">
                <p className="text-white/80 leading-relaxed">
                  A Escutative não realiza diagnóstico clínico individual.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* LINHA */}
        <div className="mt-24 h-px bg-gradient-to-r from-white/10 via-white/5 to-transparent" />

        {/* BASE */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-5">
          <p className="text-sm text-white/35">
            © {new Date().getFullYear()} Escutative. Todos os direitos
            reservados.
          </p>

          <p className="text-sm text-white/35">
            Educação • Observação • Método
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
