import { FaArrowRight } from "react-icons/fa";

function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#F5F7FA]">
      {/* FUNDO */}
      <div className="absolute inset-0">
        {/* IMAGEM FUNDO */}
        <img
          src="/image-hero.png"
          alt="Criança feliz estudando"
          className="
            absolute
            right-0
            top-0
            h-full
            w-full
            object-cover
            object-[60%_center]
            opacity-[0.95]
          "
        />

        {/* overlay branco */}
        <div
          className="
            absolute
            inset-0
            bg-gradient-to-r
            from-[#F5F7FA]
            via-[#F5F7FA]/95
            to-[#F5F7FA]/20
          "
        />

        {/* glow azul */}
        <div className="absolute top-[-250px] left-[-200px] w-[600px] h-[600px] bg-[#51bfff]/10 blur-[140px]" />

        {/* círculos premium */}
        <div
          className="
            absolute
            top-1/2
            right-[-150px]
            -translate-y-1/2
            w-[900px]
            h-[900px]
            rounded-full
            border
            border-[#003f6d]/5
          "
        />

        <div
          className="
            absolute
            top-1/2
            right-[40px]
            -translate-y-1/2
            w-[620px]
            h-[620px]
            rounded-full
            border
            border-[#003f6d]/5
          "
        />

        {/* textura */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#003f6d_1px,transparent_1px),linear-gradient(to_bottom,#003f6d_1px,transparent_1px)] bg-[size:90px_90px]" />
        </div>
      </div>

      {/* CONTAINER */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="min-h-screen flex items-center">
          {/* CONTEÚDO */}
          <div className="max-w-4xl pt-40 pb-24">
            {/* LABEL */}
            <div
              className="
                inline-flex
                items-center
                gap-3
                px-5
                py-2
                rounded-full
                border
                border-[#003f6d]/10
                bg-white/70
                backdrop-blur-xl
                shadow-sm
              "
            >
              <div className="w-2 h-2 rounded-full bg-[#51bfff] animate-pulse" />

              <span className="text-sm uppercase tracking-[0.2em] text-[#36588e]">
                Estrutura educacional especializada
              </span>
            </div>

            {/* TITULO */}
            <h1
              className="
    mt-10
    text-5xl
    md:text-7xl
    xl:text-[82px]
    leading-[0.9]
    tracking-[-0.07em]
    font-black
    text-[#07111B]
  "
            >
              Aprendizagem
              <br />
              <span className="text-[#51bfff]">exige observação.</span>
              <br />
              Decisão exige
              <br />
              <span className="text-[#FF8A00]">método.</span>
            </h1>

            {/* TEXTO */}
            <p className="mt-10 text-xl leading-relaxed text-slate-600 max-w-2xl">
              A Escutative transforma observações pedagógicas em direcionamento
              estruturado para professores, coordenação e gestão escolar.
            </p>

            {/* BOTÕES */}
            <div className="mt-12 flex flex-col sm:flex-row gap-5">
              <a
                href="#contato"
                className="
                  group
                  inline-flex
                  items-center
                  justify-center
                  gap-3

                  bg-[#FF8A00]
                  hover:bg-[#ff9d2e]

                  text-white

                  px-9
                  py-5

                  rounded-2xl

                  text-lg
                  font-semibold

                  shadow-[0_20px_50px_rgba(255,138,0,0.28)]

                  transition-all
                  duration-300

                  hover:scale-[1.02]
                "
              >
                Quero entender como funciona
                <FaArrowRight className="group-hover:translate-x-1 transition-all duration-300" />
              </a>

              <a
                href="#metodo"
                className="
                  inline-flex
                  items-center
                  justify-center

                  px-9
                  py-5

                  rounded-2xl

                  border
                  border-[#003f6d]/10

                  bg-white/70
                  backdrop-blur-xl

                  text-[#003f6d]

                  hover:bg-[#003f6d]
                  hover:text-white

                  transition-all
                  duration-300
                "
              >
                Conhecer o método
              </a>
            </div>

            {/* FOOT INFO */}
            <div className="mt-16 flex flex-wrap gap-5">
              <div
                className="
                  bg-white/75
                  backdrop-blur-xl

                  border
                  border-[#003f6d]/10

                  rounded-[26px]

                  px-7
                  py-5

                  shadow-[0_15px_40px_rgba(0,0,0,0.04)]
                "
              >
                <div className="text-[#003f6d] text-4xl font-black">+120</div>

                <p className="mt-2 text-slate-600">escolas impactadas</p>
              </div>

              <div
                className="
                  bg-[#07111B]
                  text-white

                  rounded-[26px]

                  px-7
                  py-5

                  shadow-[0_20px_60px_rgba(0,0,0,0.15)]
                "
              >
                <p className="text-sm uppercase tracking-[0.2em] text-[#51bfff]">
                  Método
                </p>

                <p className="mt-2 text-lg font-medium">
                  Observação aplicada à prática escolar
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
