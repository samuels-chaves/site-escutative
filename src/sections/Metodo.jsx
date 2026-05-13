const escolaImg = "/equipe-educacional.png";

function Metodo() {
  return (
    <section id="metodo" className="relative overflow-hidden py-32">
      {/* FUNDO GLOBAL SUAVE */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(81,191,255,0.10),transparent_35%)]" />

      {/* GRID TEXTURE */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#003f6d0f_1px,transparent_1px),linear-gradient(to_bottom,#003f6d0f_1px,transparent_1px)] bg-[size:90px_90px]" />
      </div>

      {/* CONTAINER */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* HEADER */}
        <div className="max-w-4xl">
          <span className="text-sm uppercase tracking-[0.3em] text-[#36588e]">
            Método Escutative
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
            Observação estruturada
            <br />
            <span className="text-[#36588e]">aplicada à realidade</span>
            <br />
            da escola.
          </h2>

          <p className="mt-10 text-xl leading-relaxed text-slate-600 max-w-3xl">
            A Escutative organiza a leitura da aprendizagem dentro do ambiente
            escolar, oferecendo mais clareza para decisões pedagógicas e apoio à
            equipe educacional.
          </p>
        </div>

        {/* LAYOUT */}
        <div className="mt-28 grid lg:grid-cols-[0.95fr_1.05fr] gap-24 items-center">
          {/* ETAPAS */}
          <div className="space-y-6">
            {[
              {
                number: "01",
                title: "Observação escolar",
                desc: "Identificação de sinais relacionados à escuta, atenção, compreensão e comunicação no ambiente pedagógico.",
              },

              {
                number: "02",
                title: "Organização pedagógica",
                desc: "Estruturação das informações observadas para leitura clara da equipe escolar.",
              },

              {
                number: "03",
                title: "Análise educacional",
                desc: "Interpretação das observações com foco no desenvolvimento da aprendizagem.",
              },

              {
                number: "04",
                title: "Direcionamento à escola",
                desc: "Apoio às decisões pedagógicas e alinhamento entre escola e famílias.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="
                  group
                  relative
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
                      {item.number}
                    </div>
                  </div>

                  {/* CONTEUDO */}
                  <div>
                    <h3 className="text-2xl font-bold text-[#07111B]">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-slate-600 leading-relaxed text-lg">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* VISUAL */}
          <div className="relative">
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
                src={escolaImg}
                alt="Método educacional"
                className="w-full h-[720px] object-cover"
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#07111B]/50 via-transparent to-transparent" />
            </div>

            {/* CARD SUPERIOR */}
            <div
              className="
                absolute
                top-8
                left-8
                bg-[#07111B]/90
                backdrop-blur-xl
                text-white
                rounded-[28px]
                p-8
                max-w-[320px]
                border
                border-white/10
              "
            >
              <p className="text-sm uppercase tracking-[0.25em] text-[#51bfff]">
                Estrutura aplicada
              </p>

              <h3 className="mt-5 text-3xl font-bold leading-tight">
                Método integrado à rotina pedagógica.
              </h3>
            </div>

            {/* CARD INFERIOR */}
            <div
              className="
                absolute
                -bottom-10
                right-10
                bg-white/90
                backdrop-blur-xl
                border
                border-slate-200
                rounded-[28px]
                p-8
                max-w-[300px]
                shadow-lg
              "
            >
              <div className="text-[#36588e] text-5xl font-black">+5000</div>

              <p className="mt-4 text-slate-600 leading-relaxed">
                observações realizadas em contextos educacionais.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Metodo;
