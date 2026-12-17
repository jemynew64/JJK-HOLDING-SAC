import { useRef, useState } from "react";

export const HeroNLS = () => {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleAudio = () => {
    if (!videoRef.current) return;

    if (videoRef.current.muted) {
      videoRef.current.muted = false;
      videoRef.current.volume = 1;
      setIsMuted(false);
    } else {
      videoRef.current.muted = true;
      setIsMuted(true);
    }
  };

  return (
    <section
      className="w-full font-inter"
      style={{
        backgroundImage: "url('images/nls/fondo-nls.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="w-full bg-black/30">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 flex flex-col md:flex-row items-center gap-12">
          
          {/* IZQUIERDA: TEXTO */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
              Neuroliderazgo{" "}
              <span className="text-[#FAAC29]">Social</span>
            </h1>

            <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-8">
              Un método de acción consciente para{" "}
              <span className="font-semibold">
                romper la inercia, cuestionar la hipnosis social
              </span>{" "}
              y construir comunidades que lideren con propósito, verdad y
              resultados.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-center md:items-start">
              {/* CTA 1 */}
              <a
                href="/images/inisio/Libertad Consciente Una Guía.pdf"
                download
                className="px-7 py-3 rounded-lg bg-[#FAAC29] text-white font-semibold hover:bg-[#e19a22] transition"
              >
                Descarga el Manifiesto
              </a>

              {/* CTA 2 */}
              <a
                href="https://chat.whatsapp.com/KNLre4lTHhvDM0cx88pJ2q"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3 rounded-lg bg-white/90 text-[#4D4643] font-semibold hover:bg-white transition"
              >
                Únete al movimiento
              </a>
            </div>

            <p className="text-sm text-white/80 mt-6">
              *Haz click en el video para activar o desactivar el audio
            </p>
          </div>

          {/* DERECHA: VIDEO */}
          <div
            onClick={toggleAudio}
            className="relative w-full md:w-1/2 h-[460px] md:h-[580px] lg:h-[660px] overflow-hidden rounded-2xl cursor-pointer shadow-2xl"
          >
            <video
              ref={videoRef}
              src="images/inisio/presentacionnls.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />

            {/* Indicador de audio */}
            <div className="absolute bottom-4 right-4 bg-black/60 text-white text-xs px-3 py-1 rounded-full backdrop-blur">
              {isMuted ? "Activar audio" : "Silenciar"}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
