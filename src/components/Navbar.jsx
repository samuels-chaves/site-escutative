import { FaArrowRight } from "react-icons/fa";

function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-6">
        <div
          className="
            relative
            flex
            items-center
            justify-between

            h-[92px]

            px-8

            rounded-[32px]

            border
            border-slate-200/70

            bg-white/85

            backdrop-blur-2xl

            shadow-[0_15px_60px_rgba(0,0,0,0.06)]

            overflow-hidden
          "
        >
          {/* brilho suave */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/60 via-transparent to-transparent pointer-events-none" />

          {/* LOGO */}
          <a
            href="#"
            className="
              relative
              z-10
              flex
              items-center

              transition-all
              duration-500

              hover:scale-[1.06]
            "
          >
            <img
              src="/logo-azul.png"
              alt="Escutative"
              className="
                h-[170px]
                w-auto
                object-contain
                drop-shadow-[0_10px_30px_rgba(0,63,109,0.12)]
              "
            />
          </a>

          {/* MENU */}
          <nav className="hidden lg:flex items-center gap-12 relative z-10">
            {["Sobre", "Método", "Para Escolas", "Conteúdos"].map((item, i) => (
              <a
                key={i}
                href={`#${
                  item === "Para Escolas"
                    ? "escolas"
                    : item.toLowerCase().replace("ú", "u")
                }`}
                className="
                  group
                  relative

                  text-[#07111B]/75
                  hover:text-[#003f6d]

                  text-[15px]
                  font-semibold
                  tracking-[0.01em]

                  transition-all
                  duration-300
                "
              >
                {item}

                {/* linha hover premium */}
                <span
                  className="
                    absolute
                    left-0
                    -bottom-2

                    h-[2px]
                    w-0

                    rounded-full

                    bg-[#003f6d]

                    transition-all
                    duration-300

                    group-hover:w-full
                  "
                />
              </a>
            ))}
          </nav>

          {/* BOTÃO PREMIUM */}
          <a
            href="#contato"
            className="
    group
    relative
    z-10

    hidden
    md:inline-flex

    items-center
    gap-3

    overflow-hidden

    h-[58px]

    px-8

    rounded-2xl

    border
    border-[#003f6d]/10

    bg-[#003f6d]/90
    backdrop-blur-xl

    text-white

    text-[15px]
    font-semibold

    transition-all
    duration-500

    shadow-[0_15px_40px_rgba(0,63,109,0.22)]

    hover:bg-[#003f6d]
    hover:scale-[1.03]
    hover:shadow-[0_20px_50px_rgba(0,63,109,0.32)]
  "
          >
            {/* brilho animado */}
            <span
              className="
      absolute
      inset-0

      translate-x-[-120%]

      bg-gradient-to-r
      from-transparent
      via-white/20
      to-transparent

      transition-transform
      duration-700

      group-hover:translate-x-[120%]
    "
            />

            <span className="relative z-10">Fale com a equipe</span>

            <FaArrowRight
              size={13}
              className="
      relative
      z-10

      transition-transform
      duration-300

      group-hover:translate-x-1
    "
            />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
