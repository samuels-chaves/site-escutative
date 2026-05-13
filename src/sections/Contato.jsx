function Contato() {
  const img =
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=80";

  return (
    <section id="contato" className="relative overflow-hidden py-32">
      {/* FUNDO */}
      <div className="absolute inset-0 bg-[#07111B]" />

      {/* GRADIENT */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(81,191,255,0.12),transparent_35%)]" />

      {/* GRID */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:90px_90px]" />
      </div>

      {/* CONTAINER */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        <div
          className="
            overflow-hidden
            rounded-[42px]
            border
            border-white/10
            bg-white/[0.03]
            backdrop-blur-xl
          "
        >
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            {/* LADO ESQUERDO */}
            <div className="relative p-10 md:p-16 xl:p-20">
              <span className="text-sm uppercase tracking-[0.3em] text-[#51bfff]">
                Contato
              </span>

              <h2
                className="
                  mt-8
                  text-4xl
                  md:text-6xl
                  xl:text-7xl
                  font-black
                  leading-[0.95]
                  tracking-[-0.05em]
                  text-white
                "
              >
                Vamos conversar sobre
                <br />
                <span className="text-[#51bfff]">aprendizagem e prática</span>
                <br />
                escolar.
              </h2>

              <p className="mt-10 text-xl leading-relaxed text-white/65 max-w-2xl">
                A Escutative apoia escolas na organização da observação
                pedagógica e na construção de decisões educacionais mais claras.
              </p>

              {/* IMAGEM */}
              <div
                className="
                  relative
                  mt-16
                  overflow-hidden
                  rounded-[32px]
                  border
                  border-white/10
                "
              >
                <img
                  src={img}
                  alt="Contato Escutative"
                  className="w-full h-[340px] object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#07111B]/50 via-transparent to-transparent" />
              </div>

              {/* INFO CARDS */}
              <div className="mt-8 grid md:grid-cols-2 gap-5">
                <div
                  className="
                    rounded-[28px]
                    border
                    border-white/10
                    bg-white/[0.04]
                    p-7
                  "
                >
                  <div className="text-[#51bfff] text-4xl font-black">+120</div>

                  <p className="mt-4 text-white/60 leading-relaxed">
                    escolas impactadas por observação pedagógica estruturada.
                  </p>
                </div>

                <div
                  className="
                    rounded-[28px]
                    border
                    border-white/10
                    bg-white/[0.04]
                    p-7
                  "
                >
                  <div className="text-[#51bfff] text-4xl font-black">24h</div>

                  <p className="mt-4 text-white/60 leading-relaxed">
                    para retorno inicial da equipe Escutative.
                  </p>
                </div>
              </div>
            </div>

            {/* FORM */}
            <div
              className="
                border-l
                border-white/10
                bg-white/[0.02]
                p-10
                md:p-16
                xl:p-20
              "
            >
              <div className="max-w-xl">
                <p className="text-sm uppercase tracking-[0.25em] text-[#51bfff]">
                  Fale com a equipe
                </p>

                <h3 className="mt-6 text-4xl font-bold leading-tight text-white">
                  Solicite uma apresentação institucional.
                </h3>

                {/* FORM */}
                <div className="mt-12 space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <input
                      type="text"
                      placeholder="Nome"
                      className="
                        w-full
                        rounded-2xl
                        border
                        border-white/10
                        bg-white/[0.04]
                        px-5
                        py-4
                        text-white
                        placeholder:text-white/35
                        focus:outline-none
                        focus:border-[#51bfff]
                        transition
                      "
                    />

                    <input
                      type="text"
                      placeholder="Escola"
                      className="
                        w-full
                        rounded-2xl
                        border
                        border-white/10
                        bg-white/[0.04]
                        px-5
                        py-4
                        text-white
                        placeholder:text-white/35
                        focus:outline-none
                        focus:border-[#51bfff]
                        transition
                      "
                    />
                  </div>

                  <input
                    type="email"
                    placeholder="Email"
                    className="
                      w-full
                      rounded-2xl
                      border
                      border-white/10
                      bg-white/[0.04]
                      px-5
                      py-4
                      text-white
                      placeholder:text-white/35
                      focus:outline-none
                      focus:border-[#51bfff]
                      transition
                    "
                  />

                  <textarea
                    rows="6"
                    placeholder="Como podemos ajudar sua escola?"
                    className="
                      w-full
                      rounded-2xl
                      border
                      border-white/10
                      bg-white/[0.04]
                      px-5
                      py-4
                      text-white
                      placeholder:text-white/35
                      focus:outline-none
                      focus:border-[#51bfff]
                      transition
                    "
                  />

                  <button
                    className="
                      w-full
                      rounded-2xl
                      bg-[#51bfff]
                      hover:bg-[#82d3ff]
                      py-5
                      text-lg
                      font-semibold
                      text-[#07111B]
                      transition-all
                      duration-300
                      shadow-md
                    "
                  >
                    Solicitar apresentação
                  </button>

                  <p className="text-center text-sm text-white/35">
                    Atendimento voltado para equipes pedagógicas e gestão
                    escolar.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contato;
