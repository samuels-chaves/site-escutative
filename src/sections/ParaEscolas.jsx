function ParaEscolas() {
  const img = "/para-escola.png";

  return (
    <section
      id="escolas"
      className="relative overflow-hidden bg-[#07111B] text-white py-32"
    >
      {/* FUNDO */}
      <div className="absolute inset-0">
        {/* glow */}
        <div className="absolute bottom-[-200px] left-[-200px] w-[600px] h-[600px] bg-[#51bfff]/10 blur-[160px]" />

        {/* textura */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:90px_90px]" />
        </div>
      </div>

      {/* CONTAINER */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* TOPO */}
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-20 items-end">
          {/* TITULO */}
          <div>
            <span className="text-sm uppercase tracking-[0.3em] text-[#51bfff]">
              Para escolas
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
              Estrutura pensada
              <br />
              <span className="text-[#51bfff]">para a rotina real</span>
              <br />
              da escola.
            </h2>
          </div>

          {/* TEXTO */}
          <div>
            <p className="text-xl leading-relaxed text-white/70">
              A Escutative atua de forma integrada ao ambiente escolar,
              oferecendo suporte à equipe pedagógica sem interromper a dinâmica
              da instituição.
            </p>
          </div>
        </div>

        {/* IMAGEM */}
        <div className="relative mt-24 overflow-hidden rounded-[42px]">
          <img
            src={img}
            alt="Equipe pedagógica"
            className="w-full h-[650px] object-cover"
          />

          {/* overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#07111B]/80 via-[#07111B]/10 to-transparent" />

          {/* CARD GRANDE */}
          <div
            className="
              absolute
              left-10
              bottom-10
              max-w-[500px]
              bg-[#07111B]/80
              border
              border-white/10
              backdrop-blur-xl
              rounded-[36px]
              p-10
            "
          >
            <p className="text-sm uppercase tracking-[0.2em] text-[#51bfff]">
              Integração escolar
            </p>

            <h3 className="mt-5 text-4xl font-bold leading-tight">
              Aplicação alinhada à rotina pedagógica da instituição.
            </h3>
          </div>
        </div>

        {/* GRID INFERIOR */}
        <div className="mt-20 grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {[
            {
              title: "Aplicação escolar",
              desc: "Observação realizada dentro do contexto real da escola.",
            },
            {
              title: "Equipe pedagógica",
              desc: "Comunicação estruturada para coordenação e professores.",
            },
            {
              title: "Reuniões e devolutivas",
              desc: "Direcionamentos organizados para compreensão do processo.",
            },
            {
              title: "Mais clareza",
              desc: "Apoio às decisões relacionadas ao desenvolvimento do aluno.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="
                group
                relative
                overflow-hidden
                border
                border-white/10
                bg-white/[0.03]
                rounded-[30px]
                p-8
                transition-all
                duration-500
                hover:bg-white/[0.05]
                hover:-translate-y-1
              "
            >
              {/* glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#51bfff]/10 blur-3xl opacity-0 group-hover:opacity-100 transition duration-500" />

              <div className="relative z-10">
                <div className="text-[#51bfff] text-5xl font-black">
                  0{i + 1}
                </div>

                <h3 className="mt-6 text-2xl font-bold leading-snug">
                  {item.title}
                </h3>

                <p className="mt-5 text-white/65 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ParaEscolas;
