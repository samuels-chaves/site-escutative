import { FaWhatsapp } from "react-icons/fa";

function FloatingContact() {
  const phoneNumber = "5500000000000";

  const message = "Olá, gostaria de saber mais sobre a Escutative.";

  const link = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-[999]">
      {/* GLOW */}
      <div
        className="
          absolute
          inset-0
          bg-[#51bfff]/20
          blur-2xl
          rounded-full
          scale-110
          animate-pulse
        "
      />

      {/* BOTÃO */}
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="
          relative
          group

          flex
          items-center
          gap-4

          px-5
          py-4

          rounded-full

          border
          border-white/10

          bg-[#07111B]/80
          backdrop-blur-2xl

          shadow-[0_20px_60px_rgba(0,0,0,0.35)]

          hover:scale-[1.03]
          hover:bg-[#0c1724]

          transition-all
          duration-300
        "
      >
        {/* ÍCONE */}
        <div
          className="
            relative
            w-12
            h-12
            rounded-full

            bg-[#25D366]

            flex
            items-center
            justify-center

            shadow-[0_0_25px_rgba(37,211,102,0.45)]
          "
        >
          {/* ONLINE */}
          <div
            className="
              absolute
              top-0
              right-0

              w-3
              h-3

              rounded-full
              bg-white

              border-2
              border-[#25D366]
            "
          />

          <FaWhatsapp
            size={24}
            className="
              text-white
              group-hover:scale-110
              transition-all
              duration-300
            "
          />
        </div>

        {/* TEXTO */}
        <div className="hidden sm:block">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">
            Atendimento
          </p>

          <p className="text-white font-medium mt-1">Falar no WhatsApp</p>
        </div>
      </a>
    </div>
  );
}

export default FloatingContact;
