import { Link } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

export const PaginaConversaciones = () => {
  const conversaciones = [
    {
      numero: "01",
      categoria: "Reflexiones",
      titulo: "Conversaciones que nos ayudan a mirar diferente",
      descripcion:
        "Un espacio para compartir ideas, experiencias y preguntas que nos invitan a salir de lo cotidiano y observar la realidad desde otra perspectiva.",
    },
    {
      numero: "02",
      categoria: "Sociedad",
      titulo: "¿Estamos realmente escuchando a los demás?",
      descripcion:
        "Conversar no significa solamente hablar. También significa escuchar, comprender y descubrir aquello que normalmente pasa desapercibido.",
    },
    {
      numero: "03",
      categoria: "Ideas",
      titulo: "Pensar diferente también es una forma de avanzar",
      descripcion:
        "Las grandes transformaciones muchas veces comienzan con una pregunta sencilla, una idea inesperada o una conversación capaz de cambiar nuestra mirada.",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="pt-20 bg-white">
        {/* HERO */}
        <section className="relative overflow-hidden bg-[#F7F5F0]">
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#FAAC29]/20"></div>

          <div className="absolute -bottom-40 -left-40 w-[430px] h-[430px] rounded-full bg-[#288196]/10"></div>

          <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-24 md:py-32">
            <div className="max-w-5xl">
              <span className="inline-block text-sm md:text-base uppercase tracking-[0.25em] font-semibold text-[#FAAC29] mb-6">
                Nuevo espacio de reflexión
              </span>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] text-[#4D4643]">
                Nuevas
                <br />
                Conversaciones
                <br />
                <span className="text-[#288196]">Alucinantes</span>
              </h1>

              <div className="w-24 h-1 bg-[#FAAC29] mt-10 mb-8"></div>

              <p className="text-lg md:text-2xl text-gray-600 leading-relaxed max-w-3xl">
                Un espacio para conversar, cuestionar, descubrir nuevas ideas y
                observar el mundo desde perspectivas diferentes.
              </p>
            </div>
          </div>
        </section>

        {/* PRESENTACIÓN */}
        <section className="py-20 md:py-28 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-center">
            <div>
              <span className="text-[#FAAC29] font-semibold uppercase tracking-widest text-sm">
                ¿Por qué conversar?
              </span>

              <h2 className="text-3xl md:text-5xl font-semibold text-[#4D4643] mt-4 mb-7 leading-tight">
                Las mejores ideas muchas veces nacen de una buena conversación.
              </h2>

              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Vivimos rodeados de información, opiniones y respuestas rápidas.
                Sin embargo, cada vez tenemos menos espacios para detenernos,
                escuchar y conversar de verdad.
              </p>

              <p className="text-lg text-gray-600 leading-relaxed">
                <strong className="text-[#4D4643]">
                  Nuevas Conversaciones Alucinantes
                </strong>{" "}
                nace como un lugar para compartir reflexiones, experiencias e
                ideas capaces de despertar curiosidad, pensamiento crítico y
                nuevas formas de mirar nuestra realidad.
              </p>
            </div>

            {/* BLOQUE VISUAL */}
            <div className="relative">
              <div className="bg-[#288196] p-10 md:p-14 min-h-[420px] flex flex-col justify-between">
                <div>
                  <span className="text-white/60 text-sm uppercase tracking-[0.2em]">
                    Conversar · Escuchar · Descubrir
                  </span>

                  <p className="text-3xl md:text-4xl text-white font-semibold leading-snug mt-8">
                    “Una conversación puede cambiar una idea.
                    <br />
                    Una idea puede cambiar una vida.”
                  </p>
                </div>

                <div className="flex items-center gap-4 mt-12">
                  <div className="w-14 h-[2px] bg-[#FAAC29]"></div>
                  <span className="text-white font-medium">
                    Máximo Kinast
                  </span>
                </div>
              </div>

              <div className="absolute -bottom-5 -right-5 w-28 h-28 bg-[#FAAC29] -z-10"></div>
            </div>
          </div>
        </section>

        {/* CONVERSACIONES */}
        <section className="bg-gray-100 py-20 md:py-28 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
              <div>
                <span className="text-[#FAAC29] uppercase tracking-widest font-semibold text-sm">
                  Para comenzar
                </span>

                <h2 className="text-3xl md:text-5xl font-semibold text-[#4D4643] mt-3">
                  Nuevas conversaciones
                </h2>
              </div>

              <p className="text-gray-600 max-w-xl text-base md:text-lg">
                Ideas para detenernos unos minutos, cuestionar aquello que damos
                por sentado y abrir nuevas posibilidades.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {conversaciones.map((item) => (
                <article
                  key={item.numero}
                  className="group bg-white min-h-[390px] p-8 flex flex-col border border-gray-200 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex justify-between items-start mb-10">
                    <span className="text-5xl font-light text-[#FAAC29]">
                      {item.numero}
                    </span>

                    <span className="text-xs uppercase tracking-widest text-gray-400 border border-gray-200 px-3 py-1">
                      {item.categoria}
                    </span>
                  </div>

                  <h3 className="text-2xl font-semibold leading-snug text-[#4D4643] mb-5 group-hover:text-[#288196] transition">
                    {item.titulo}
                  </h3>

                  <p className="text-gray-600 leading-relaxed mb-8">
                    {item.descripcion}
                  </p>

                  <div className="mt-auto flex items-center gap-3 text-[#288196] font-semibold">
                    <span>Seguir conversando</span>
                    <span className="group-hover:translate-x-2 transition-transform">
                      →
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FRASE */}
        <section className="py-24 md:py-32 px-6 bg-white">
          <div className="max-w-5xl mx-auto text-center">
            <div className="text-[#FAAC29] text-6xl font-serif leading-none mb-5">
              “
            </div>

            <p className="text-3xl md:text-5xl font-light text-[#4D4643] leading-tight">
              No todas las conversaciones cambian el mundo.
              <span className="font-semibold">
                {" "}
                Pero muchas pueden cambiar nuestra manera de verlo.
              </span>
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#288196] px-6 py-20">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="text-center lg:text-left">
              <span className="text-[#FAAC29] uppercase text-sm font-semibold tracking-widest">
                Sigamos conversando
              </span>

              <h2 className="text-3xl md:text-4xl font-semibold text-white mt-3 mb-4">
                ¿Tienes una idea que merece una conversación?
              </h2>

              <p className="text-white/80 text-lg max-w-2xl">
                Siempre hay una nueva perspectiva esperando ser descubierta.
              </p>
            </div>

            <Link
              to="/contactos"
              className="shrink-0 px-9 py-4 bg-[#FAAC29] text-white font-semibold text-lg hover:bg-[#e39a20] transition"
            >
              Conversemos
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};