export const ImpactoSocial = () => {
  const impactos = [
    {
      title: "Personas más conscientes",
      text: "Individuos que cuestionan la inercia social, despiertan criterio propio y toman decisiones con mayor libertad y responsabilidad.",
    },
    {
      title: "Grupos activos",
      text: "Comunidades pequeñas que se organizan, dialogan y actúan desde la ética, el respeto y la cooperación.",
    },
    {
      title: "Cambio real",
      text: "Transformaciones que comienzan a nivel local, pero generan un efecto multiplicador en organizaciones y territorios.",
    },
  ];

  const frases = [
    "El verdadero cambio no empieza en el sistema, empieza en la consciencia.",
    "No se trata de liderar masas, sino de despertar personas.",
    "Un pequeño grupo consciente puede cambiarlo todo.",
  ];

  return (
    <section className="w-full bg-gray-100 py-20 px-4 font-inter">
      <div className="max-w-6xl mx-auto">

        {/* TÍTULO */}
        <h2 className="text-3xl md:text-4xl font-semibold text-[#4D4643] text-center mb-6">
          Impacto y Transformación Social
        </h2>

        {/* LÍNEA */}
        <div className="w-16 h-1 bg-[#FAAC29] mx-auto mb-10"></div>

        {/* DESCRIPCIÓN */}
        <p className="text-center text-base md:text-lg text-[#4D4643] max-w-4xl mx-auto mb-14">
          El Neuroliderazgo Social no es una teoría. Es una práctica viva que ya
          está generando conciencia, diálogo y acción ética en distintos contextos.
        </p>

        {/* BLOQUES DE IMPACTO */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {impactos.map((i, idx) => (
            <div
              key={idx}
              className="bg-white p-8 shadow-md border-t-4 border-[#FAAC29]"
            >
              <h3 className="text-xl font-semibold text-[#4D4643] mb-4">
                {i.title}
              </h3>
              <p className="text-[#4D4643] leading-relaxed">
                {i.text}
              </p>
            </div>
          ))}
        </div>

        {/* FRASES */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {frases.map((f, idx) => (
            <div
              key={idx}
              className="bg-white p-6 italic text-center text-[#4D4643] shadow"
            >
              “{f}”
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
