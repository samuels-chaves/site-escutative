function Sobre() {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden bg-[#07111B] text-white py-32"
    >
      {/* FUNDO */}
      <div className="absolute inset-0">
        {/* gradiente */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#07111B] via-[#08131f] to-[#0b1724]" />

        {/* glow */}
        <div className="absolute top-0 left-[-200px] w-[500px] h-[500px] bg-[#51bfff]/10 blur-[140px]" />

        {/* textura */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:90px_90px]" />
        </div>
      </div>

      {/* CONTAINER */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* TOPO */}
        <div className="max-w-4xl">
          <span className="text-sm uppercase tracking-[0.3em] text-[#51bfff]">
            Sobre a Escutative
          </span>

          <h2
            className="
              mt-8
              text-4xl
              md:text-6xl
              font-black
              leading-[1]
              tracking-[-0.04em]
            "
          >
            Uma estrutura educacional
            <br />
            <span className="text-[#51bfff]">voltada à observação</span>
            <br />
            da aprendizagem.
          </h2>
        </div>

        {/* GRID */}
        <div className="mt-20 grid lg:grid-cols-[1.1fr_0.9fr] gap-20 items-center">
          {/* TEXTO */}
          <div>
            <p className="text-xl leading-relaxed text-white/75">
              A Escutative atua dentro do ambiente escolar identificando sinais
              que impactam diretamente o processo de aprendizagem, com foco em
              escuta, atenção, compreensão, memória e comunicação.
            </p>

            <p className="mt-8 text-xl leading-relaxed text-white/75">
              O objetivo não é diagnóstico clínico, mas ampliar a clareza da
              equipe pedagógica sobre comportamentos e padrões que influenciam o
              desenvolvimento dos estudantes.
            </p>

            {/* LINHA */}
            <div className="mt-14 h-px w-full bg-gradient-to-r from-[#51bfff]/40 to-transparent" />

            {/* PRINCÍPIOS */}
            <div className="mt-14 grid sm:grid-cols-2 gap-10">
              {/* ITEM */}
              <div>
                <div className="text-[#51bfff] text-5xl font-black">01</div>

                <h3 className="mt-5 text-2xl font-bold">
                  Observação estruturada
                </h3>

                <p className="mt-4 text-white/65 leading-relaxed">
                  Análise realizada diretamente no contexto escolar e na rotina
                  pedagógica.
                </p>
              </div>

              {/* ITEM */}
              <div>
                <div className="text-[#51bfff] text-5xl font-black">02</div>

                <h3 className="mt-5 text-2xl font-bold">Clareza pedagógica</h3>

                <p className="mt-4 text-white/65 leading-relaxed">
                  Apoio à leitura educacional e às decisões relacionadas ao
                  desenvolvimento do aluno.
                </p>
              </div>

              {/* ITEM */}
              <div>
                <div className="text-[#51bfff] text-5xl font-black">03</div>

                <h3 className="mt-5 text-2xl font-bold">Integração escolar</h3>

                <p className="mt-4 text-white/65 leading-relaxed">
                  Estrutura aplicada junto à equipe pedagógica e à dinâmica da
                  escola.
                </p>
              </div>

              {/* ITEM */}
              <div>
                <div className="text-[#51bfff] text-5xl font-black">04</div>

                <h3 className="mt-5 text-2xl font-bold">
                  Comunicação objetiva
                </h3>

                <p className="mt-4 text-white/65 leading-relaxed">
                  Informações organizadas para apoiar escola, professores e
                  famílias.
                </p>
              </div>
            </div>
          </div>

          {/* VISUAL */}
          <div className="relative">
            {/* IMAGEM */}
            <div className="relative overflow-hidden rounded-[40px]">
              <img
                src="/sobre.png"
                alt="Ambiente escolar"
                className="w-full h-[760px] object-cover"
              />

              {/* overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#07111B] via-transparent to-transparent" />
            </div>

            {/* CARD FLUTUANTE */}
            <div
              className="
                absolute
                -left-10
                bottom-10
                max-w-[320px]
                border
                border-white/10
                bg-[#0d1c2b]/90
                backdrop-blur-xl
                p-8
                rounded-[32px]
                shadow-2xl
              "
            >
              <p className="text-sm uppercase tracking-[0.2em] text-[#51bfff]">
                Direção educacional
              </p>

              <h3 className="mt-5 text-3xl font-bold leading-tight">
                Mais clareza para compreender sinais que impactam a
                aprendizagem.
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Sobre;
