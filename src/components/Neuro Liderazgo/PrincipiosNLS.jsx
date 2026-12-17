export const PrincipiosNLS = () => {
  const principios = [
    {
      title: "Inercia Social",
      text: "La mayoría de las personas repite patrones, ideas y comportamientos sin cuestionarlos. La inercia mantiene a las sociedades quietas incluso cuando el daño es evidente.",
    },
    {
      title: "Entropía Social",
      text: "Cuando no hay liderazgo consciente ni propósito compartido, los sistemas sociales se deterioran: aumenta la confusión, el conflicto y la pérdida de sentido.",
    },
    {
      title: "Hipnosis Social",
      text: "Vivimos condicionados por narrativas culturales, políticas y mediáticas que normalizan lo injusto. El primer paso del cambio es despertar.",
    },
  ];

  return (
    <section className="w-full bg-gray-100 py-20 px-4 font-inter">
      <div className="max-w-6xl mx-auto">

        {/* TÍTULO */}
        <h2 className="text-3xl md:text-4xl font-semibold text-[#4D4643] text-center mb-6">
          Principios del Neuroliderazgo Social
        </h2>

        {/* LÍNEA */}
        <div className="w-16 h-1 bg-[#FAAC29] mx-auto mb-12"></div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {principios.map((p, i) => (
            <div
              key={i}
              className="bg-white p-8 shadow-md border-t-4 border-[#FAAC29]"
            >
              <h3 className="text-xl font-semibold text-[#4D4643] mb-4">
                {p.title}
              </h3>
              <p className="text-[#4D4643] leading-relaxed">
                {p.text}
              </p>
            </div>
          ))}

        </div>

        {/* FRASE FINAL */}
        <p className="text-center text-base md:text-lg text-[#4D4643] max-w-4xl mx-auto mt-14">
          El Neuroliderazgo Social no busca culpables, busca
          <strong> personas conscientes</strong> capaces de actuar con ética,
          criterio y compromiso colectivo.
        </p>

      </div>
    </section>
  );
};
