function Conteudos() {
  const destaque =
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1800&q=80";

  const conteudos = [
    {
      numero: "01",
      titulo: "Sinais precoces de dificuldade de aprendizagem",
      desc: "Como identificar indicadores dentro da rotina escolar antes que evoluam para dificuldades mais complexas.",
    },

    {
      numero: "02",
      titulo: "Escuta e atenção no ambiente escolar",
      desc: "O papel da atenção e da escuta no desenvolvimento da aprendizagem.",
    },

    {
      numero: "03",
      titulo: "Leitura pedagógica do comportamento",
      desc: "Como interpretar comportamentos sem reduzir o aluno a rótulos clínicos.",
    },

    {
      numero: "04",
      titulo: "O papel da escola na observação",
      desc: "A importância da equipe pedagógica na compreensão do desenvolvimento dos estudantes.",
    },
  ];

  return (
    <section id="conteudos" className="relative overflow-hidden py-32">
      {/* FUNDO */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(81,191,255,0.10),transparent_35%)]" />

      {/* GRID */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#003f6d10_1px,transparent_1px),linear-gradient(to_bottom,#003f6d10_1px,transparent_1px)] bg-[size:90px_90px]" />
      </div>

      {/* CONTAINER */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* HEADER */}
        <div className="max-w-4xl">
          <span className="text-sm uppercase tracking-[0.3em] text-[#36588e]">
            Conteúdos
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
              text-[#07111B]
            "
          >
            Reflexões sobre
            <br />
            <span className="text-[#36588e]">aprendizagem, observação</span>
            <br />e prática escolar.
          </h2>

          <p className="mt-10 text-xl leading-relaxed text-slate-600 max-w-3xl">
            A Escutative compartilha conteúdos voltados à compreensão da
            aprendizagem no ambiente escolar, fortalecendo a leitura pedagógica
            e a observação educacional.
          </p>
        </div>

        {/* LAYOUT */}
        <div className="mt-28 grid lg:grid-cols-[1fr_1fr] gap-20 items-start">
          {/* COLUNA ESQUERDA */}
          <div>
            {/* IMAGEM */}
            <div
              className="
                relative
                overflow-hidden
                rounded-[40px]
                border
                border-slate-200/70
                shadow-lg
              "
            >
              <img
                src={destaque}
                alt="Conteúdo educacional"
                className="w-full h-[520px] object-cover"
              />

              {/* overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#07111B]/50 via-transparent to-transparent" />
            </div>

            {/* BLOCO EDITORIAL */}
            <div
              className="
                relative
                -mt-20
                ml-10
                max-w-[520px]
                rounded-[32px]
                border
                border-slate-200/70
                bg-white/85
                backdrop-blur-xl
                p-10
                shadow-lg
              "
            >
              <span className="text-sm uppercase tracking-[0.25em] text-[#36588e]">
                Conteúdo em destaque
              </span>

              <h3 className="mt-5 text-4xl font-black leading-tight text-[#07111B]">
                Aprendizagem exige observação antes da decisão pedagógica.
              </h3>

              <p className="mt-6 text-slate-600 leading-relaxed text-lg">
                Reflexões aplicadas ao contexto escolar para ampliar a clareza
                sobre sinais que impactam o desenvolvimento dos estudantes.
              </p>

              <button
                className="
                  mt-8
                  inline-flex
                  items-center
                  justify-center
                  rounded-2xl
                  bg-[#07111B]
                  hover:bg-[#36588e]
                  px-7
                  py-4
                  text-white
                  font-medium
                  transition-all
                  duration-300
                  shadow-md
                "
              >
                Explorar conteúdos
              </button>
            </div>
          </div>

          {/* COLUNA DIREITA */}
          <div className="space-y-6">
            {conteudos.map((item, i) => (
              <div
                key={i}
                className="
                  group
                  rounded-[28px]
                  border
                  border-slate-200/70
                  bg-white/70
                  backdrop-blur-xl
                  p-8
                  transition-all
                  duration-300
                  hover:border-[#51bfff]/30
                  hover:shadow-md
                "
              >
                <div className="flex gap-6">
                  {/* NUMERO */}
                  <div className="flex-shrink-0">
                    <div
                      className="
                        w-16
                        h-16
                        rounded-2xl
                        bg-[#36588e]/10
                        flex
                        items-center
                        justify-center
                        text-[#36588e]
                        font-black
                        text-xl
                      "
                    >
                      {item.numero}
                    </div>
                  </div>

                  {/* TEXTO */}
                  <div>
                    <h3 className="text-2xl font-bold leading-snug text-[#07111B]">
                      {item.titulo}
                    </h3>

                    <p className="mt-4 text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Conteudos;
