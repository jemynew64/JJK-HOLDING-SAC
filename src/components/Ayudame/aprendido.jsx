export const LoQueAprendi = () => {
  const cards = [
    {
      image: "images/nozotros/trayecto.png",
      title: "Trayectoria internacional",
      description:
        "Experiencia profesional desarrollada principalmente en Europa, con visión global de los negocios.",
      bg: "bg-[#FEDE66]",
    },
    {
      image: "images/nozotros/vision.png",
      title: "Visión estratégica",
      description:
        "Capacidad de adaptación a distintos contextos culturales y empresariales.",
      bg: "bg-[#FEBF66]",
    },
    {
      image: "images/nozotros/sector.png",
      title: "Sectores empresariales",
      description:
        "Trabajo con empresas de sectores como industria, comercio, servicios y organizaciones sociales.",
      bg: "bg-[#FEDE66]",
    },
  ];

  return (
    <div className="w-full bg-gray-100 flex flex-col justify-center items-center py-16 px-4 font-inter">
      <div className="w-full max-w-7xl">

        {/* TÍTULO */}
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 text-center mb-6">
          Lo que aprendí en el camino
        </h2>

        {/* TEXTO */}
        <p className="text-base md:text-lg text-gray-700 text-center max-w-4xl mx-auto mb-12">
          Con los años comprendí que las decisiones no se toman únicamente desde
          la razón. La experiencia me enseñó que las emociones, las percepciones
          y los valores influyen profundamente en la forma en que las personas
          confían, compran y se comprometen.
        </p>

        {/* CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {cards.map((card, index) => (
            <div
              key={index}
              className={`max-w-sm w-full overflow-hidden shadow-lg rounded-xl ${card.bg}`}
            >
              <img
                className="w-full h-70 object-cover"
                src={card.image}
                alt={card.title}
              />

              <div className="px-7 py-7 text-center">
                <h3 className="font-bold text-xl mb-4 text-gray-900">
                  {card.title}
                </h3>
                <p className="text-gray-800 text-base leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* FRASE FINAL */}
        <p className="mt-14 text-center text-lg md:text-xl font-medium text-gray-800 italic max-w-4xl mx-auto">
          “Entender a las personas es el primer paso para construir relaciones duraderas.”
        </p>

      </div>
    </div>
  );
};
