import desayunoCover from "../../assets/eventos/desayunoempresarial.webp";
import bescoCover from "../../assets/eventos/fotogrupo.webp";
import { WebinarIA } from "./WebinarIA";

// A supported WebP that fails to load does not trigger the picture fallback.
const useOriginalImage = (event) => {
  const source = event.currentTarget.parentElement.querySelector('source');
  if (source?.hasAttribute('srcset')) source.removeAttribute('srcset');
};

export const EventosRealizados = () => {
  const videos = [
    {
      img: "images/eventoz/Marketing sensoral.png",
      url: "https://www.youtube.com/watch?v=3LK19KcYRYY",
      alt: "Marketing sensoral",
    },
    {
      img: "images/eventoz/Conversación Hipnótica.png",
      url: "https://youtu.be/7257Pu2Jov8?si=f_FU-2iO6t9O7FWj",
      alt: "Conversación Hipnótica",
    },
    {
      img: "images/eventoz/Marketing Subliminal.jpg",
      url: "https://youtu.be/LXoOeK7oFhU?si=ChctU67vUVAzBK5b",
      alt: "Marketing Subliminal",
    },
    {
      img: "images/eventoz/Plan de Marketing.png",
      url: "https://youtu.be/27Jr0uui8Ls?si=hg9ivH_rv19GNrFM",
      alt: "Plan de Marketing",
    },
    {
      img: "images/eventoz/Growth Hacking.png",
      url: "https://youtu.be/L6ZJs_VY0WA?si=ULdCX6NPsFnnzdYT",
      alt: "Growth Hacking",
    },
    {
      img: "images/eventoz/inteligencia artificial .png",
      url: "https://youtu.be/WcUnwKS-dIo?si=b38CkOGQeaiJLBu1",
      alt: "Inteligencia artificial",
    },
    {
      img: "images/eventoz/Storytelling.png",
      url: "https://youtu.be/dKc9ZqdSnLU?si=O2wM5aDMUZVlmRp5",
      alt: "Storytelling",
    },
    {
      img: "images/eventoz/Como Crear una Tienda Virtual.png",
      url: "https://youtu.be/ut_01OmFki0?si=7LgQxM7VOCw-GVRE",
      alt: "Cómo crear una tienda virtual",
    },
    {
      img: "images/eventoz/plan Marketing digital.png",
      url: "https://youtu.be/qtgwKNN3FME?si=xY_bVQzj2A54jnpX",
      alt: "Plan marketing digital",
    },
    {
      img: "images/eventoz/21 Tendencias del Marketing Digital.png",
      url: "https://youtu.be/spiDlgsnY_A?si=kQ4zI6IkG1i65gye",
      alt: "21 tendencias del marketing digital",
    },
    {
      img: "images/eventoz/Técnicas de Ventas para Innovadores.png",
      url: "https://youtu.be/ZsWnR4cg0G0?si=EAvGMOJUBg5A6ZVY",
      alt: "Técnicas de ventas para innovadores",
    },
  ];

  return (
    <section className="w-full py-16 px-4 font-inter">
      <div className="max-w-7xl mx-auto">
        {/* TÍTULO */}
        <h2 className="text-3xl md:text-4xl font-semibold text-[#4D4643] text-center">
          Eventos
        </h2>

        {/* LÍNEA DECORATIVA */}
        <div className="w-16 h-1 bg-[#FAAC29] mx-auto mt-4 mb-12"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10 items-start">
          <WebinarIA />
          <article className="relative overflow-hidden shadow-lg bg-white [container-type:inline-size]">
            <figure>
              <img
                src="/images/universidades/cena.jpeg"
                alt="Celebración del cumpleaños de Jimenita en familia alrededor de la mesa"
                width="1600"
                height="900"
                loading="lazy"
                decoding="async"
                className="block w-full h-auto object-contain"
              />
              <figcaption className="absolute inset-x-0 top-0 px-[4%] pt-[3%] pb-[2%] text-center text-[#4D4643] bg-gradient-to-b from-white/95 via-white/90 to-transparent">
                <h3 className="text-[clamp(14px,3.6cqw,24px)] leading-tight font-semibold">
                  Celebrando el cumpleaños de Jimenita en familia
                </h3>
              </figcaption>
            </figure>
          </article>

          <article className="overflow-hidden shadow-lg bg-white">
            <h3 className="sr-only">Desayuno Empresarial</h3>
            <picture>
              <source srcSet={desayunoCover} type="image/webp" />
            <img
              src="/images/desayunoempresarial.jpg"
              alt="Desayuno Empresarial: Neuroventas e Inteligencia Virtual. Expositor: Máximo Kinast. 21 de noviembre de 2026."
              width="1280"
              height="720"
              decoding="async"
              onError={useOriginalImage}
              className="block w-full h-auto object-contain"
            />
            </picture>
          </article>

          <article className="relative overflow-hidden shadow-lg bg-white [container-type:inline-size]">
            <picture>
              <source srcSet={bescoCover} type="image/webp" />
            <img
              src="/images/fotogrupo.jpeg"
              alt="Fotografía grupal de Máximo Kinast y los participantes del taller de ventas inmobiliarias para BESCO."
              width="1600"
              height="1068"
              decoding="async"
              onError={useOriginalImage}
              className="block w-full h-auto object-contain"
            />
            </picture>
            <div className="absolute inset-x-0 top-0 px-[4%] pt-[3%] pb-[2%] text-center text-[#4D4643] bg-gradient-to-b from-white/95 via-white/90 to-transparent">
              <h3 className="text-[clamp(14px,3.6cqw,24px)] leading-tight font-semibold">
                Taller de ventas inmobiliarias para BESCO
              </h3>
              <p className="mt-[1.5%] text-[clamp(11px,2.5cqw,16px)] leading-snug font-medium">
                Realizado el <time dateTime="2026-09-21">21 de septiembre de 2026</time>
              </p>
            </div>
          </article>
        </div>

        {/* GRID VIDEOS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {videos.map((v, idx) => (
            <a
              key={idx}
              href={v.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden shadow-lg bg-white"
            >
              {/* Imagen */}
              <img
                src={v.img}
                alt={v.alt}
                className="w-full h-60 object-cover"
              />

              {/* Overlay oscuro suave */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition"></div>

              {/* Botón Play */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-md group-hover:scale-105 transition">
                  <svg
                    className="w-7 h-7 text-[#FAAC29] ml-1"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
